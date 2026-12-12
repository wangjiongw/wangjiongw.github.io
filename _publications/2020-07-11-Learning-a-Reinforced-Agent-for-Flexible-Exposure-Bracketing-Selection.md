---
title: "Learning a Reinforced Agent for Flexible Exposure Bracketing Selection"
short_title: "EBSNet"
collection: publications
permalink: /publication/2020-06-16-Learning-a-Reinforced-Agent-for-Flexible-Exposure-Bracketing-Selection
date: 2020-06-16
year: 2020
venue: "CVPR 2020"
topic: "Real-World Perception"
category: "perception"
selected: true
lead_or_core: false
badge: "CVPR 2020"
one_liner: "Reinforcement learning agent selecting optimal multi-exposure bracketing from a single auto-exposure preview for HDR imaging."
authors: "Zhouxia Wang, Jiawei Zhang, Mude Lin, Jiong Wang, Ping Luo, and Jimmy Ren"
role: "Co-author; low-level vision and HDR multi-exposure fusion research."
metrics:
  - "HDR Imaging"
  - "RL Agent"
links:
  - type: paper
    label: "CVPR"
    url: "https://openaccess.thecvf.com/content_CVPR_2020/papers/Wang_Learning_a_Reinforced_Agent_for_Flexible_Exposure_Bracketing_Selection_CVPR_2020_paper.pdf"
  - type: project
    label: "CVF"
    url: "https://openaccess.thecvf.com/content_CVPR_2020/html/Wang_Learning_a_Reinforced_Agent_for_Flexible_Exposure_Bracketing_Selection_CVPR_2020_paper.html"
bibtex: |
  @InProceedings{Wang_2020_CVPR,
    author    = {Wang, Zhouxia and Zhang, Jiawei and Lin, Mude and Wang, Jiong and Luo, Ping and Ren, Jimmy},
    title     = {Learning a Reinforced Agent for Flexible Exposure Bracketing Selection},
    booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
    month     = {June},
    year      = {2020}
  }
---

Automatically selecting exposure bracketing is critical for high dynamic range (HDR) imaging via multi-exposure fusion. Unlike prior methods that require camera response functions, sensor noise models, or multi-exposure preview streams, **EBSNet** formulates exposure selection as a reinforced agent jointly trained with a multi-exposure fusion network (MEFNet), predicting optimal exposure brackets directly from a single auto-exposure preview image alongside a new benchmark dataset.
