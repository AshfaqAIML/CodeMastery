# AI From Scratch: Volume 2 - Deep Learning — Chapter Outline

> Course ID `AI-FROM-SCRATCH-VOL2-DEEP-LEARNING` · domain `artificial-intelligence` · 5 chapters · 58 lessons.
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Deep learning from first principles: the perceptron, multi-layer networks, backpropagation, activation and loss functions, plus computer vision and speech & audio.

## Target Audience

Absolute beginners and early learners in the course's domain. The material assumes little or no prior knowledge; every unfamiliar term is explained when it first appears, and every lesson builds on what came before it in simple, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Each lesson opens with why the topic matters, teaches it with worked examples and analogies, then checks understanding with exercises or self-assessment before moving on. Technical accuracy is never sacrificed for simplicity, and no jargon is used before it has been explained.

## Prerequisites

None at course level — the first chapter starts from zero. Individual lessons record their own prerequisites in their manuscripts.

## Learning Outcomes

- Implement a perceptron from scratch in Python, including the weight update rule and
- Explain why a single perceptron can only solve linearly separable problems and demon-
- Construct a multi-layer perceptron by composing OR, NAND, and AND gates to solve
- Diagnose common neural network failures (NaN loss, flat loss curve, overfitting, oscilla-
- Apply the "overfit one batch" technique to verify that your model architecture and train-
- Inspect gradient magnitudes, activation distributions, and weight norms to identify van-
- Distinguish the three main video-modelling approaches (2D+pool, 3D conv, spatio-
- Implement frame sampling, temporal pooling, and a 2D+pool baseline classifier in Py-
- Explain why I3D's "inflated" 3D kernels transfer well from ImageNet weights and what
- Distinguish SAM (visual prompts only), Grounded SAM / SAM 2 (detector + SAM), and
- Explain the SAM 3 architecture: shared backbone + image detector + memory-based
- Use Hugging Face transformers SAM 3 integration for text-prompted detection, segmen-

## Complete Chapter Index

### Chapter 1 — Part 1 ΓÇö Chapters 1ΓÇô12

- **Directory:** `chapters/01-part-1`
- **Purpose:** Chapters 1 to 12 of AI From Scratch: Volume 2 - Deep Learning.
- **Learning objectives:**
  - Implement a perceptron from scratch in Python, including the weight update rule and
  - Explain why a single perceptron can only solve linearly separable problems and demon-
  - Construct a multi-layer perceptron by composing OR, NAND, and AND gates to solve
- **Lessons:**
  - 1. The Perceptron — The perceptron is the atom of neural networks. Split it open and you find weights, a bias, and a decision.
  - 2. Multi-Layer Networks and Forward Pass — One neuron draws a line. Stack them, and you can draw anything.
  - 3. Backpropagation from Scratch — Backpropagation is the algorithm that makes learning possible. Without it, neural networks are just expensive random number generators.
  - 4. Activation Functions — Without nonlinearity, your 100-layer network is a fancy matrix multiply. Activations are the gates that let neural networks think in curves.
  - 5. Loss Functions — Your network makes a prediction. The ground truth says otherwise. How wrong is it? That number is the loss. Pick the wrong loss function and your model optimizes for the wrong thing entirely.
  - 6. Optimizers — Gradient descent tells you which direction to move. It says nothing about how far or how fast. SGD is a compass. Adam is GPS with traffic data.
  - 7. Regularization — Your model gets 99% on training data and 60% on test data. It memorized instead of learning. Regularization is the tax you impose on complexity to force generalization.
  - 8. Weight Initialization and Training Stability — Initialize wrong and training never starts. Initialize right and 50 layers train as smoothly as 3.
  - 9. Learning Rate Schedules and Warmup — The learning rate is the single most important hyperparameter. Not the architec- ture. Not the dataset size. Not the activation function. The learning rate. If you tune nothing else, tune this.
  - 10. Build Your Own Mini Framework — You have built neurons, layers, networks, backprop, activations, loss functions, opti- mizers, regularization, initialization, and LR schedules. All as separate pieces. Now wire them together into a framework. Not PyTorch. Not TensorFlow. Yours.
  - 11. Introduction to PyTorch — You built the engine from pistons and crankshafts. Now learn the one everyone actually drives.
  - 12. Introduction to JAX — PyTorch mutates tensors. TensorFlow builds graphs. JAX compiles pure functions. That last one changes how you think about deep learning.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** none (course start)
- **Expected competencies:** completing “Introduction to JAX” and the chapter's recorded takeaways.

### Chapter 2 — Part 2 ΓÇö Chapters 13ΓÇô24

- **Directory:** `chapters/02-part-2`
- **Purpose:** Chapters 13 to 24 of AI From Scratch: Volume 2 - Deep Learning.
- **Learning objectives:**
  - Diagnose common neural network failures (NaN loss, flat loss curve, overfitting, oscilla-
  - Apply the "overfit one batch" technique to verify that your model architecture and train-
  - Inspect gradient magnitudes, activation distributions, and weight norms to identify van-
- **Lessons:**
  - 1. Debugging Neural Networks — Your network compiled. It ran. It produced a number. The number is wrong and nothing crashed. Welcome to the hardest kind of debugging - the kind where there is no error message.
  - 2. Image Fundamentals ΓÇö Pixels, Channels, Color Spaces — An image is a tensor of light samples. Every vision model you will ever use starts from this one fact.
  - 3. Convolutions from Scratch — A convolution is a tiny dense layer you slide across an image, sharing the same weights at every location.
  - 4. CNNs ΓÇö LeNet to ResNet — Every major CNN of the last thirty years is the same conv-nonlinearity-downsample recipe with one new idea bolted on. Learn the ideas in order.
  - 5. Image Classification — A classifier is a function from pixels to a probability distribution over classes. Ev- erything else is plumbing.
  - 6. Transfer Learning & Fine-Tuning — Somebody else spent a million GPU hours teaching a network what edges, textures, and object parts look like. You should borrow those features before training your own.
  - 7. Object Detection ΓÇö YOLO from Scratch — Detection is classification plus regression, run at every position in a feature map, then cleaned up with non-maximum suppression.
  - 8. Semantic Segmentation ΓÇö U-Net — Segmentation is classification at every pixel. U-Net makes it work by pairing a downsampling encoder with an upsampling decoder and wiring skip connections between them.
  - 9. Instance Segmentation ΓÇö Mask R-CNN — Add a tiny mask branch to a Faster R-CNN detector and you have instance segmen- tation. The hard part is RoIAlign, and it is harder than it looks.
  - 10. Image Generation ΓÇö GANs — A GAN is two neural networks in a fixed game. One draws, one critiques. They get better together until the drawings fool the critic.
  - 11. Image Generation ΓÇö Diffusion Models — A diffusion model learns to denoise. Train it to remove a tiny bit of noise from a noisy image, repeat that backwards a thousand times, and you have an image generator.
  - 12. Stable Diffusion ΓÇö Architecture & Fine-Tuning — Stable Diffusion is a DDPM that runs in the latent space of a pretrained VAE, con- ditioned on text via cross-attention, sampled with a fast deterministic ODE solver, and steered by classifier-free guidance.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–1
- **Expected competencies:** completing “Stable Diffusion ΓÇö Architecture & Fine-Tuning” and the chapter's recorded takeaways.

### Chapter 3 — Part 3 ΓÇö Chapters 25ΓÇô36

- **Directory:** `chapters/03-part-3`
- **Purpose:** Chapters 25 to 36 of AI From Scratch: Volume 2 - Deep Learning.
- **Learning objectives:**
  - Distinguish the three main video-modelling approaches (2D+pool, 3D conv, spatio-
  - Implement frame sampling, temporal pooling, and a 2D+pool baseline classifier in Py-
  - Explain why I3D's "inflated" 3D kernels transfer well from ImageNet weights and what
- **Lessons:**
  - 1. Video Understanding ΓÇö Temporal Modeling — A video is a sequence of images plus the physics that connects them. Every video model either treats time as an extra axis (3D conv), a sequence to attend over (trans- former), or a feature to extract once and pool (2D+pool).
  - 2. 3D Vision ΓÇö Point Clouds & NeRFs — 3D vision comes in two flavours. Point clouds are the sensor's raw output. NeRFs are the learned volumetric field. Both answer "what is where in space."
  - 3. Vision Transformers (ViT) — Cut the image into patches, treat each patch as a word, run a standard transformer. Don't look back.
  - 4. Real-Time Vision ΓÇö Edge Deployment — Edge inference is the discipline of getting a 90-accuracy model to run at 30 fps on a device with 2 GB of RAM. Every percentage point of accuracy is traded against milliseconds of latency.
  - 5. Build a Complete Vision Pipeline ΓÇö Capstone — A production vision system is a chain of models and rules stitched with data con- tracts. The pieces are already in this phase; the capstone wires them together end-to-end.
  - 6. Self-Supervised Vision ΓÇö SimCLR, DINO, MAE — Labels are the bottleneck of supervised vision. Self-supervised pretraining removes them: learn visual features from 100M unlabelled images, fine-tune on 10k labelled ones.
  - 7. Open-Vocabulary Vision ΓÇö CLIP — Train an image encoder and a text encoder together so that matching (image, cap- tion) pairs land at the same point in a shared space. That is the whole trick.
  - 8. OCR & Document Understanding — OCR is a three-stage pipeline - detect text boxes, recognise the characters, then lay them out. Every modern OCR system reorders these stages or merges them.
  - 9. Image Retrieval & Metric Learning — A retrieval system ranks candidates by a distance in embedding space. Metric learn- ing is the discipline of shaping that space so the distances mean what you want.
  - 10. Keypoint Detection & Pose Estimation — A pose is a set of ordered keypoints. A keypoint detector is a heatmap regressor. Everything else is bookkeeping.
  - 11. 3D Gaussian Splatting from Scratch — A scene is a cloud of millions of 3D Gaussians. Each one has a position, orientation, scale, opacity, and a colour that depends on viewing direction. Rasterise them, backprop through the rasterisation, done.
  - 12. Diffusion Transformers & Rectified Flow — The U-Net is not the secret of diffusion. Replace it with a transformer, swap the noise schedule for a straight-line flow, and suddenly you have SD3, FLUX, and every 2026 text-to-image model.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–2
- **Expected competencies:** completing “Diffusion Transformers & Rectified Flow” and the chapter's recorded takeaways.

### Chapter 4 — Part 4 ΓÇö Chapters 37ΓÇô48

- **Directory:** `chapters/04-part-4`
- **Purpose:** Chapters 37 to 48 of AI From Scratch: Volume 2 - Deep Learning.
- **Learning objectives:**
  - Distinguish SAM (visual prompts only), Grounded SAM / SAM 2 (detector + SAM), and
  - Explain the SAM 3 architecture: shared backbone + image detector + memory-based
  - Use Hugging Face transformers SAM 3 integration for text-prompted detection, segmen-
- **Lessons:**
  - 1. SAM 3 & Open-Vocabulary Segmentation — Give a model a text prompt and an image and get masks for every matching object. SAM 3 made that a single forward pass.
  - 2. Vision-Language Models ΓÇö The ViT-MLP-LLM Pattern — A vision encoder converts an image into tokens. An MLP projector maps those tokens into the LLM's embedding space. A language model does the rest. That pattern - ViT-MLP-LLM - is every production VLM in 2026.
  - 3. Monocular Depth & Geometry Estimation — A depth map is a single-channel image where each pixel is a distance from the camera. Predicting it from one RGB frame used to be impossible without stereo or LiDAR. In 2026 a frozen ViT encoder plus a lightweight head gets within a few percent of groundΓÇª
  - 4. Multi-Object Tracking & Video Memory — Tracking is detection plus association. Detect every frame. Match this frame's detections to last frame's tracks by ID.
  - 5. World Models & Video Diffusion — A video model that predicts the next seconds of a scene is a world simulator. Con- dition that prediction on actions and you have a learned game engine.
  - 6. Audio Fundamentals ΓÇö Waveforms, Sampling, Fourier Transform — Waveforms are the raw signal. Spectrograms are the representation. Mel features are the ML-friendly form. Every modern ASR and TTS pipeline walks this ladder, and the first rung is understanding sampling and Fourier.
  - 7. Spectrograms, Mel Scale & Audio Features — Neural nets do not consume raw waveforms well. They consume spectrograms. They consume mel spectrograms even better. Every ASR, TTS, and audio classifier in 2026 lives or dies by this single preprocessing choice.
  - 8. Audio Classification ΓÇö From k-NN on MFCCs to AST and BEATs — Everything from "dog barking vs siren" to "which language is this" is audio classifi- cation. The features are mels. The architecture moves each decade. The evaluation stays AUC, F1, and per-class recall.
  - 9. Speech Recognition (ASR) ΓÇö CTC, RNN-T, Attention — Speech recognition is audio classification at every timestep, glued together by a sequence model that knows English and silence. CTC, RNN-T, and attention are the three ways to do it. Pick one and understand why.
  - 10. Whisper ΓÇö Architecture & Fine-Tuning — Whisper is a 30-second-window transformer encoder-decoder, trained on 680k hours of multilingual weakly-supervised audio-text pairs. One architecture, multiple tasks, robust across 99 languages. The 2026 reference ASR.
  - 11. Speaker Recognition & Verification — ASR asks "what did they say?" Speaker recognition asks "who said it?" The math looks the same - embeddings plus cosine - but every production decision hinges on a single EER number.
  - 12. Text-to-Speech (TTS) ΓÇö From Tacotron to F5 and Kokoro — ASR inverts speech to text; TTS inverts text to speech. The 2026 stack is three parts: text ΓåÆtokens, tokens ΓåÆmel, mel ΓåÆwaveform. Each part has a default model that fits in a laptop.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–3
- **Expected competencies:** completing “Text-to-Speech (TTS) ΓÇö From Tacotron to F5 and Kokoro” and the chapter's recorded takeaways.

### Chapter 5 — Part 5 ΓÇö Chapters 49ΓÇô58

- **Directory:** `chapters/05-part-5`
- **Purpose:** Chapters 49 to 58 of AI From Scratch: Volume 2 - Deep Learning.
- **Learning objectives:**
  - See the recorded objectives inside each lesson manuscript.
- **Lessons:**
  - 1. Voice Cloning & Voice Conversion — Voice cloning reads your text in someone else's voice. Voice conversion rewrites your voice into someone else's while preserving what you said. Both hang on the same decomposition: separate speaker identity from content.
  - 2. Music Generation ΓÇö MusicGen, Stable Audio, Suno, and the Licensing Earthquake — 2026 music generation: Suno v5 and Udio v4 dominate commercial; MusicGen, Sta- ble Audio Open, and ACE-Step lead open-source. The technical problem is mostly solved. The legal problem (Warner Music $500M settlement, UMG settlement) re- shaped the field inΓÇª
  - 3. Audio-Language Models ΓÇö Qwen2.5-Omni, Audio Flamingo, GPT-4o Audio — 2026 audio-language models reason over speech + environmental sound + music. Qwen2.5-Omni-7B matches GPT-4o Audio on MMAU-Pro. Audio Flamingo Next beats Gemini 2.5 Pro on LongAudioBench. The gap between open and closed is essentially closed - except onΓÇª
  - 4. Real-Time Audio Processing — Batch pipelines process a file. Real-time pipelines process the next 20 milliseconds before the next 20 arrive. Every conversational AI, broadcast studio, and telephony bot lives and dies by this latency budget.
  - 5. Build a Voice Assistant Pipeline ΓÇö The Phase 6 Capstone — Everything from lessons 01-11, stitched together. Build a voice assistant that lis- tens, reasons, and talks back. In 2026 that is a solved engineering problem, not a research problem - but the integration details decide whether it ships.
  - 6. Neural Audio Codecs ΓÇö EnCodec, SNAC, Mimi, DAC and the Semantic-Acoustic Split — 2026 audio generation is almost all tokens. EnCodec, SNAC, Mimi, and DAC turn continuous waveforms into discrete sequences that a transformer can predict. The semantic-vs-acoustic token split - first-codebook as semantic, rest as acoustic - is the mostΓÇª
  - 7. Voice Activity Detection & Turn-Taking ΓÇö Silero, Cobra, and the Flush Trick — Every voice agent lives or dies on two decisions: is the user speaking now, and are they done? VAD answers the first. Turn-detection (VAD + silence-hangover + semantic endpoint model) answers the second. Get either wrong and your assistant either cuts usersΓÇª
  - 8. Streaming Speech-to-Speech ΓÇö Moshi, Hibiki, and Full-Duplex Dialogue — 2024-2026 redefined voice AI. Moshi ships a single model that listens and speaks simultaneously at 200 ms latency. Hibiki does speech-to-speech translation chunk- by-chunk. Both abandon the ASR ΓåÆLLM ΓåÆTTS pipeline for a unified full-duplex architecture overΓÇª
  - 9. Voice Anti-Spoofing & Audio Watermarking ΓÇö ASVspoof 5, AudioSeal, WaveVerify — Voice cloning shipped faster than defenses. 2026 production voice systems need two things: a detector (AASIST, RawNet2) that classifies real vs fake speech, and a watermark (AudioSeal) that survives compression and editing. Ship both or do not ship voiceΓÇª
  - 10. Audio Evaluation ΓÇö WER, MOS, UTMOS, MMAU, FAD, and the Open Leaderboards — You cannot ship what you cannot measure. This lesson names the 2026 metrics for every audio task: ASR (WER, CER, RTFx), TTS (MOS, UTMOS, SECS, WER- on-ASR-round-trip), audio-language (MMAU, LongAudioBench), music (FAD, CLAP), and speaker (EER). Plus theΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–4
- **Expected competencies:** completing “Audio Evaluation ΓÇö WER, MOS, UTMOS, MMAU, FAD, and the Open Leaderboards” and the chapter's recorded takeaways.

## Course Progression Map

START
Chapter 1: Part 1 ΓÇö Chapters 1ΓÇô12
  ↓
Chapter 2: Part 2 ΓÇö Chapters 13ΓÇô24
  ↓
Chapter 3: Part 3 ΓÇö Chapters 25ΓÇô36
  ↓
Chapter 4: Part 4 ΓÇö Chapters 37ΓÇô48
  ↓
Chapter 5: Part 5 ΓÇö Chapters 49ΓÇô58

END

## Practical Work

Worked examples, dry runs, practice problems and project work are embedded inside the lesson manuscripts themselves (the course was authored that way). Learners should type out and run every example, then attempt each exercise before reading its solution or recorded takeaways.

## Assessment Framework

Assessment is continuous and embedded: every lesson carries recorded learning objectives, key takeaways and — where the author provided them — self-assessment prompts. A chapter is mastered when a learner can explain its concepts in their own words and pass every lesson's self-check without looking back.

## Glossary Requirements

Important terminology must be explained in simple language the first time it appears. The lesson manuscripts already follow this rule (each chapter introduces and defines its own terms); future chapter generation must continue to explain every new term on first use.

## Learning Resources

- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.
- The provenance of this library is documented in `docs/COURSE_MIGRATION_MAP.md`.
- Always prefer official documentation for technical claims; never fabricate citations (see the course README's research policy).

## Scope Boundaries

This course teaches AI From Scratch: Volume 2 - Deep Learning as scoped by its recorded lessons. Related-but-different subjects live in their own courses elsewhere in the library (see the domain README at `../../README.md` and the master catalog at `docs/COURSE_CATALOG.md`) — do not duplicate their material here.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist and are non-empty;
- lesson numbering is sequential and matches this outline;
- every lesson keeps its original educational content intact (lossless policy);
- the chapter's `status` frontmatter reflects reality (`published` only when live on the website).

> Chapter count: **5** (programme limit is 25 — within limit).
