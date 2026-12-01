"""Regenerate the annulus illustration and favicon using NumPy and SciPy."""

from pathlib import Path
from struct import pack
from zlib import compress, crc32

import numpy as np
from scipy.optimize import brentq
from scipy.special import jv, yv


ASSETS = Path(__file__).resolve().parents[1] / "source" / "assets"


def chunk(kind, data):
    return pack(">I", len(data)) + kind + data + pack(">I", crc32(kind + data))


def write_png(path, pixels):
    height, width, _ = pixels.shape
    rows = b"".join(b"\0" + row.tobytes() for row in pixels)
    path.write_bytes(
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0))
        + chunk(b"IDAT", compress(rows, 9))
        + chunk(b"IEND", b"")
    )


def blend(base, color, opacity):
    return base + opacity[..., None] * (np.asarray(color) - base)


def annulus_eigenmode():
    width, height = 1200, 824
    inner_radius, m = 0.36, 3

    def radial(k, radius):
        return jv(m, k * radius) * yv(m, k * inner_radius) - yv(m, k * radius) * jv(m, k * inner_radius)

    candidates = np.linspace(0.1, 20, 400)
    values = radial(candidates, 1)
    bound = np.flatnonzero(values[:-1] * values[1:] < 0)[0]
    k = brentq(lambda k: radial(k, 1), candidates[bound], candidates[bound + 1])
    samples = radial(k, np.linspace(inner_radius, 1, 1001))[1:-1]
    assert np.all(samples * samples[500] > 0), "Expected the first radial mode."
    assert abs(radial(k, 1)) < 1e-11

    yy, xx = np.mgrid[:height, :width]
    x, y = (xx - (width - 1) / 2) / 325, ((height - 1) / 2 - yy) / 325
    radius = np.hypot(x, y)
    theta = np.arctan2(y, x)
    radial_amplitude = radial(k, np.clip(radius, inner_radius, 1)) / samples[500]
    radial_amplitude /= np.max(np.abs(samples / samples[500]))
    amplitude = radial_amplitude * np.cos(m * theta)
    magnitude = np.abs(amplitude)
    domain = (inner_radius <= radius) & (radius <= 1)

    light = np.exp(-0.65 * radius**2)
    pixels = np.array([10, 22, 32]) + light[..., None] * np.array([10, 20, 27])
    grid = np.maximum(
        np.exp(-((np.remainder(x + 0.06, 0.12) - 0.06) / 0.0019)**2),
        np.exp(-((np.remainder(y + 0.06, 0.12) - 0.06) / 0.0019)**2),
    )
    pixels = blend(pixels, [117, 162, 171], 0.16 * grid * light)
    axes = np.exp(-(np.minimum(np.abs(x), np.abs(y)) / 0.004)**2)
    pixels = blend(pixels, [117, 162, 171], 0.24 * axes * light)
    pixels = blend(pixels, [13, 31, 43], 0.80 * domain)
    sign = (amplitude >= 0)[..., None]
    color = np.where(sign, [56, 182, 177], [224, 138, 83])
    pixels = blend(pixels, color, domain * 0.79 * magnitude**0.76)

    contour = np.zeros_like(radius)
    slope = np.hypot(*np.gradient(magnitude))
    for level in np.arange(0.09, 1, 0.085):
        line = np.exp(-((magnitude - level) / np.maximum(0.001, 0.7 * slope))**2)
        contour = np.maximum(contour, line)
    line_color = np.where(sign, [169, 237, 216], [255, 214, 153])
    pixels = blend(pixels, line_color, domain * 0.62 * contour)

    boundary_distance = np.minimum(np.abs(radius - inner_radius), np.abs(radius - 1))
    boundary = np.exp(-(boundary_distance / 0.0026)**2)
    pixels = blend(pixels, [157, 185, 185], 0.71 * boundary)
    write_png(ASSETS / "annulus-eigenmode.png", np.rint(pixels).clip(0, 255).astype(np.uint8))
    print(f"Annulus m={m}, inner radius={inner_radius}, eigenvalue={k*k:.9f}")


def favicon():
    yy, xx = np.mgrid[:64, :64]
    radius = np.hypot(xx - 31.5, yy - 31.5)
    base = np.zeros((64, 64, 3)) + [18, 82, 81]
    outer = np.exp(-((radius - 18) / 1.45)**2)
    inner = np.exp(-((radius - 7) / 1.45)**2)
    pixels = blend(base, [232, 243, 224], np.maximum(outer, inner))
    write_png(ASSETS / "favicon.png", np.rint(pixels).astype(np.uint8))


if __name__ == "__main__":
    annulus_eigenmode()
    favicon()
