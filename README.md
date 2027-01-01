<div align="center">

# Trellis-Coded Diffusion for Screen Content Image Compression at Ultra-Low Bitrates

Chao Jiao<sup>1</sup>, Dachun Kai<sup>2</sup>, Huanqiang Zeng<sup>3,4</sup>, Yao Zhao<sup>1</sup>, Weisi Lin<sup>2</sup>, Huihui Bai<sup>1</sup>

<sup>1</sup>Beijing Jiaotong University &nbsp; <sup>2</sup>Nanyang Technological University &nbsp; <sup>3</sup>Xiamen University of Technology &nbsp; <sup>4</sup>Huaqiao University

[**Project Page**](https://cjiao0322.github.io/TrellisCodec/)

</div>

## Introduction

TrellisCodec is a screen content image compression framework for ultra-low bitrates. A generative base codec encodes the entire image, and
a diffusion model regenerates the text regions. At each coded step, the encoder selects a sequence of atoms that form a path through a
finite-state trellis, and the Viterbi algorithm finds the path with the largest correlation with the residual. The decoder reproduces the
same atoms from the transmitted indices and signs.

<img src="media/fig/framework.webp" width="850">

## Main Results

Rate-distortion performance on SCID, WebUI, SCI1K, and SIQAD:

<img src="media/fig/rd.webp" width="850">

BD-rate (%) of TrellisCodec with VVC-SCC as the anchor:

| Dataset | CER | T-PSNR | LPIPS |
|---|---|---|---|
| SCID | -32.9 | -36.3 | -61.1 |
| WebUI | -33.8 | -34.2 | -54.4 |
| SCI1K | -24.5 | -39.3 | -69.3 |
| SIQAD | -36.0 | -34.5 | -58.6 |

Visual comparison (more examples on the [project page](https://cjiao0322.github.io/TrellisCodec/)):

<img src="media/fig/visual.webp" width="850">

## Code

The code and the pretrained model will be released after the paper is accepted.

## Citation

If you find this work useful, please cite:

```bibtex
@misc{jiao2027trelliscodec,
  title  = {Trellis-Coded Diffusion for Screen Content Image Compression at Ultra-Low Bitrates},
  author = {Jiao, Chao and Kai, Dachun and Zeng, Huanqiang and Zhao, Yao and Lin, Weisi and Bai, Huihui},
  year   = {2027},
  url    = {https://github.com/CJiao0322/TrellisCodec}
}
```
