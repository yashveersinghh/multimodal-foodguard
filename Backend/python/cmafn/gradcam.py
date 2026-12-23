import base64
from io import BytesIO

import torch
from PIL import Image


def _png(image):
    buffer = BytesIO()
    image.save(buffer, format="PNG")
    return "data:image/png;base64," + base64.b64encode(buffer.getvalue()).decode("ascii")


@torch.enable_grad()
def generate_gradcam(model, image, image_tensor, spectral, tabular, pred_idx):
    features = []
    hook = model.efficientnet.bn2.register_forward_hook(
        lambda module, inputs, output: features.append(output)
    )
    try:
        logits = model(image_tensor, spectral, tabular)
    finally:
        hook.remove()

    if logits.argmax(dim=1).item() != pred_idx:
        raise ValueError("Explanation pass predicted a different class")

    activation, = features
    gradient, = torch.autograd.grad(logits[0, pred_idx], activation)
    weights = gradient.mean(dim=(2, 3), keepdim=True)
    cam = (weights * activation.detach()).sum(dim=1, keepdim=True).relu()
    size = image_tensor.shape[-2:]
    cam = torch.nn.functional.interpolate(cam, size=size, mode="bilinear", align_corners=False)
    cam = cam[0, 0] - cam.min()
    peak = cam.max()
    if not torch.isfinite(peak) or peak <= 0:
        raise ValueError("No spatial variation in class activation")

    # Jet RGB ramps, applied directly to the normalized positive Grad-CAM.
    intensity = (cam / peak).cpu().unsqueeze(-1)
    rgb = (1.5 - (4 * intensity - torch.tensor([3, 2, 1])).abs()).clamp(0, 1)
    heatmap = Image.fromarray((rgb * 255).round().byte().numpy())
    original = image.resize((size[1], size[0]), Image.Resampling.BILINEAR)
    return {
        "original": _png(original),
        "heatmap": _png(heatmap),
        "overlay": _png(Image.blend(original, heatmap, 0.5)),
    }
