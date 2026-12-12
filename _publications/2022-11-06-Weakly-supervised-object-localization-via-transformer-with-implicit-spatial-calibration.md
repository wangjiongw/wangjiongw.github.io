---
title: "Weakly Supervised Object Localization via Transformer with Implicit Spatial Calibration"
short_title: "Spatial Calibration Transformer"
collection: publications
permalink: /publication/2022-11-06-Weakly-supervised-object-localization-via-transformer-with-implicit-spatial-calibration
date: 2022-10-23
year: 2022
venue: "ECCV 2022"
topic: "Real-World Perception"
category: "perception"
selected: true
lead_or_core: false
badge: "ECCV 2022"
one_liner: "Spatial Calibration Module unifying patch-token semantic affinity and spatial structure for accurate weakly supervised localization."
authors: "Haotian Bai, Ruimao Zhang, Jiong Wang, and Xiang Wan"
role: "Co-author; vision representation and weakly supervised localization research."
metrics:
  - "WSOL"
  - "Vision Transformer"
links:
  - type: paper
    label: "arXiv"
    url: "https://arxiv.org/abs/2207.10447"
  - type: code
    label: "Code"
    url: "https://github.com/hbai98/SCM"
bibtex: |
  @inproceedings{bai2022weakly,
    title={Weakly Supervised Object Localization via Transformer with Implicit Spatial Calibration},
    author={Bai, Haotian and Zhang, Ruimao and Wang, Jiong and Wan, Xiang},
    booktitle={European Conference on Computer Vision (ECCV)},
    pages={612--628},
    year={2022},
    organization={Springer}
  }
---

Weakly Supervised Object Localization (WSOL) localizes objects using only image-level labels. While visual Transformers alleviate partial activation in traditional CAMs through long-range self-attention, they often neglect spatial coherence and diffuse activation far beyond object boundaries. We introduce the **Spatial Calibration Module (SCM)**, incorporating semantic similarities of patch tokens and their spatial relationships into a unified diffusion model with a learnable spatial-semantic balance, achieving state-of-the-art localization on CUB-200-2011 and ILSVRC.
