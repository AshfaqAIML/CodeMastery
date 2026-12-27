---
lesson_id: AIML-ENGINEER-CH05-L08
title: "Autoencoders and Generative Models"
chapter_id: AIML-ENGINEER-CH05
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 27
order: 8
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-56-autoencoders-and-generative-models"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Autoencoders and Generative Models

### Learning Objectives

By the end of this chapter you will be able to:

- Understand how autoencoders learn compressed representations of data

- Explain the mathematical difference between vanilla autoencoders and Variational Autoencoders (VAEs)

- Understand the adversarial training dynamics behind GANs

- Implement autoencoders, VAEs, and GANs in PyTorch

- Understand the conceptual foundation of diffusion models

- Apply generative models to real-world tasks like anomaly detection and image generation

- Answer interview questions on generative modeling with confidence

### Introduction

So far, most of the deep learning you've studied has been discriminative — given an input, predict a label or a value. A classifier answers "what is this?" A regressor answers "how much?"

Generative models flip the question. Instead of predicting a label for existing data, they learn to create new data that resembles what they were trained on. Given thousands of faces, a generative model learns what makes a face a face, well enough to produce faces that never existed. Given medical scans, it learns what normal tissue looks like well enough to flag what doesn't.

This chapter covers the three foundational families of generative models that show up constantly in both interviews and production systems: autoencoders, GANs, and (at a conceptual level) diffusion models. These are also the intellectual ancestors of the generative AI systems — including image generators and, indirectly, LLMs — that dominate the industry in 2026.

### Autoencoders: Architecture and Applications

### The Core Idea

An autoencoder is a neural network trained to reconstruct its own input. That sounds pointless at first — why train a network to output what you fed it? The trick is in the architecture: the network is forced to pass the data through a bottleneck that is much smaller than the input.

Input (784 dims)  →  Encoder  →  Latent Code (32 dims)  →  Decoder  →  Output (784 dims)
     x                                    z                                  x̂

Because the bottleneck is narrow, the network cannot simply memorize and pass through the input. It must learn a compressed representation that captures the most important structure in the data — the underlying pattern, not the raw pixels.

### Components

Encoder — compresses the input x into a low-dimensional latent vector z.

Latent Space (Bottleneck) — the compressed representation. Its dimensionality is a hyperparameter you choose.

Decoder — reconstructs an approximation x̂ of the original input from z.

Reconstruction Loss — measures how different x̂ is from x, typically Mean Squared Error (MSE) for continuous data or Binary Cross-Entropy for pixel values scaled to [0,1].

```py
$$\mathcal{L}_{recon} = |x - \hat{x}|^2$$
```

### Why the Bottleneck Matters

If the latent dimension equals the input dimension, the network can trivially learn the identity function — copy input to output — and learn nothing useful. The bottleneck forces dimensionality reduction, similar in spirit to PCA, but autoencoders can learn non-linear compressions, which is where they outperform PCA on complex data like images.

### Autoencoder in PyTorch

```py
import torch
import torch.nn as nn

class Autoencoder(nn.Module):
    """
    Simple fully-connected autoencoder for 28x28 grayscale images (e.g. MNIST).
    Input dimension: 784 (flattened 28x28)
    Latent dimension: 32
    """
    def __init__(self, input_dim=784, latent_dim=32):
        super().__init__()

        self.encoder = nn.Sequential(
            nn.Linear(input_dim, 256),
            nn.ReLU(),
            nn.Linear(256, 64),
            nn.ReLU(),
            nn.Linear(64, latent_dim)          # Bottleneck
        )

        self.decoder = nn.Sequential(
            nn.Linear(latent_dim, 64),
            nn.ReLU(),
            nn.Linear(64, 256),
            nn.ReLU(),
            nn.Linear(256, input_dim),
            nn.Sigmoid()                       # Pixel values in [0, 1]
        )

    def forward(self, x):
        z = self.encoder(x)
        x_hat = self.decoder(z)
        return x_hat, z


# Training loop
model = Autoencoder()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)
criterion = nn.MSELoss()

def train_step(batch_images):
    """batch_images: (batch_size, 784) flattened and normalized to [0,1]"""
    optimizer.zero_grad()
    reconstructed, latent = model(batch_images)
    loss = criterion(reconstructed, batch_images)
    loss.backward()
    optimizer.step()
    return loss.item()

# Simulated training loop
for epoch in range(10):
    dummy_batch = torch.rand(64, 784)   # Replace with real DataLoader batch
    loss = train_step(dummy_batch)
    print(f"Epoch {epoch+1} | Reconstruction Loss: {loss:.4f}")
```

### Types of Autoencoders

### Applications

Dimensionality reduction — an alternative to PCA that captures non-linear structure.

Anomaly detection — train on "normal" data only. At inference, if reconstruction error is high, the input is likely anomalous, since the model never learned to reconstruct that pattern well. This is widely used in fraud detection and industrial sensor monitoring.

Denoising — train with noisy inputs and clean targets; the model learns to strip noise.

Image compression — the latent code is a compact representation of the image.

Pretraining / feature extraction — the encoder alone can serve as a feature extractor for downstream tasks.

### Variational Autoencoders (VAE)

### The Problem with Vanilla Autoencoders

A vanilla autoencoder learns a latent space, but that space has no guaranteed structure. Points between two encoded examples might decode into garbage, and there's no principled way to sample a new latent vector z and get a meaningful output — the latent space is just wherever the network happened to put things.

VAEs fix this by forcing the latent space to follow a known, continuous probability distribution — typically a standard normal distribution N(0, I). This lets you sample from that distribution and decode a genuinely new, valid output.

### The Key Architectural Difference

A vanilla autoencoder's encoder outputs a single vector z.

A VAE's encoder outputs two vectors: a mean μ and a standard deviation σ, defining a distribution N(μ, σ²). The latent vector z is then sampled from this distribution.

Input x → Encoder → μ, σ  →  Sample z ~ N(μ, σ²)  →  Decoder → x̂

### The Reparameterization Trick

You cannot backpropagate through a random sampling operation directly — sampling is not differentiable. The reparameterization trick solves this:

$$z = \mu + \sigma \odot \epsilon, \quad \epsilon \sim N(0, I)$$

Instead of sampling z directly, we sample random noise ε from a fixed standard normal distribution (which requires no gradient), then compute z as a deterministic function of μ, σ, and ε. Gradients can now flow through μ and σ normally.

### The VAE Loss Function

The VAE loss has two terms:

```py
$$\mathcal{L}{VAE} = \underbrace{|x - \hat{x}|^2}{\text{Reconstruction Loss}} + \underbrace{D_{KL}\big(N(\mu,\sigma^2) ,|, N(0,1)\big)}_{\text{KL Divergence}}$$
```

Reconstruction loss ensures the decoded output resembles the input — same role as in a vanilla autoencoder.

KL Divergence measures how far the learned distribution N(μ, σ²) is from the standard normal N(0, 1). This term acts as a regularizer, pulling every input's latent distribution toward a shared, continuous space, so that sampling anywhere in that space produces something plausible.

There is a direct tension between the two terms: reconstruction loss wants each input to have its own precise, distinct latent code; KL divergence wants all codes to collapse toward the same standard distribution. This trade-off is what gives VAEs a smooth, meaningful latent space — the price is typically blurrier reconstructions than a vanilla autoencoder.

For Gaussian distributions, the KL divergence term has a closed form:

```py
$$D_{KL} = -\frac{1}{2}\sum_{i=1}^{d}\left(1 + \log(\sigma_i^2) - \mu_i^2 - \sigma_i^2\right)$$
```

### VAE in PyTorch

```py
import torch
import torch.nn as nn
import torch.nn.functional as F

class VAE(nn.Module):
    def __init__(self, input_dim=784, hidden_dim=256, latent_dim=32):
        super().__init__()

        # Encoder
        self.fc1 = nn.Linear(input_dim, hidden_dim)
        self.fc_mu = nn.Linear(hidden_dim, latent_dim)       # outputs μ
        self.fc_logvar = nn.Linear(hidden_dim, latent_dim)   # outputs log(σ²)

        # Decoder
        self.fc2 = nn.Linear(latent_dim, hidden_dim)
        self.fc_out = nn.Linear(hidden_dim, input_dim)

    def encode(self, x):
        h = F.relu(self.fc1(x))
        mu = self.fc_mu(h)
        logvar = self.fc_logvar(h)
        return mu, logvar

    def reparameterize(self, mu, logvar):
        """The reparameterization trick"""
        std = torch.exp(0.5 * logvar)
        eps = torch.randn_like(std)     # ε ~ N(0, I)
        return mu + eps * std

    def decode(self, z):
        h = F.relu(self.fc2(z))
        return torch.sigmoid(self.fc_out(h))

    def forward(self, x):
        mu, logvar = self.encode(x)
        z = self.reparameterize(mu, logvar)
        x_hat = self.decode(z)
        return x_hat, mu, logvar

    def sample(self, num_samples, latent_dim=32, device="cpu"):
        """Generate brand new data by sampling directly from N(0, I)"""
        z = torch.randn(num_samples, latent_dim).to(device)
        return self.decode(z)


def vae_loss(x_hat, x, mu, logvar):
    recon_loss = F.binary_cross_entropy(x_hat, x, reduction="sum")
    kl_div = -0.5 * torch.sum(1 + logvar - mu.pow(2) - logvar.exp())
    return recon_loss + kl_div


# Training step
model = VAE()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

def train_step(batch_images):
    optimizer.zero_grad()
    x_hat, mu, logvar = model(batch_images)
    loss = vae_loss(x_hat, batch_images, mu, logvar)
    loss.backward()
    optimizer.step()
    return loss.item()

# Generate new, never-before-seen samples after training
new_samples = model.sample(num_samples=16)
print(new_samples.shape)   # torch.Size([16, 784])
```

### Generative Adversarial Networks (GANs)

### The Core Idea

A GAN takes a completely different approach to generation. Instead of an encoder-decoder pair, it pits two networks against each other in a competitive game.

Generator (G) — takes random noise z as input and tries to produce realistic fake data.

Discriminator (D) — takes an image (real or fake) and tries to correctly classify it as real or fake.

Random Noise z → Generator → Fake Image
                                   ↓
Real Image  ────────────────→  Discriminator → Real / Fake

The Generator never sees real data directly. It only gets better by trying to fool the Discriminator. The Discriminator only gets better by trying to catch the Generator. Training them together, in opposition, drives both to improve — this is where the name "adversarial" comes from.

### The Minimax Game

GANs are trained with a minimax objective:

```py
$$\min_G \max_D ; \mathbb{E}{x \sim p{data}}[\log D(x)] + \mathbb{E}_{z \sim p_z}[\log(1 - D(G(z)))]$$
```

In plain terms:

- The Discriminator wants to maximize this value — assign high probability to real images and low probability to fake ones.

- The Generator wants to minimize this value — produce fakes that the Discriminator assigns high probability to (fooling it).

Training alternates between updating D and updating G, one batch at a time.

### Training Loop Logic

For each batch:
    1. Train Discriminator:
       - Feed real images → D should output "real" (label 1)
       - Feed fake images from G → D should output "fake" (label 0)
       - Update D's weights only

    2. Train Generator:
       - Generate fake images
       - Feed them to D
       - G wants D to say "real" (label 1) — this is the trick
       - Update G's weights only (D's weights stay frozen during this step)

### GAN in PyTorch

```py
import torch
import torch.nn as nn

LATENT_DIM = 100
IMG_DIM = 784

class Generator(nn.Module):
    def __init__(self, latent_dim=LATENT_DIM, img_dim=IMG_DIM):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(latent_dim, 128),
            nn.LeakyReLU(0.2),
            nn.Linear(128, 256),
            nn.BatchNorm1d(256),
            nn.LeakyReLU(0.2),
            nn.Linear(256, img_dim),
            nn.Tanh()                     # Output in [-1, 1]
        )

    def forward(self, z):
        return self.net(z)


class Discriminator(nn.Module):
    def __init__(self, img_dim=IMG_DIM):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(img_dim, 256),
            nn.LeakyReLU(0.2),
            nn.Linear(256, 128),
            nn.LeakyReLU(0.2),
            nn.Linear(128, 1),
            nn.Sigmoid()                  # Probability "real"
        )

    def forward(self, x):
        return self.net(x)


generator = Generator()
discriminator = Discriminator()

criterion = nn.BCELoss()
opt_g = torch.optim.Adam(generator.parameters(), lr=2e-4, betas=(0.5, 0.999))
opt_d = torch.optim.Adam(discriminator.parameters(), lr=2e-4, betas=(0.5, 0.999))

def train_step(real_images):
    batch_size = real_images.size(0)
    real_labels = torch.ones(batch_size, 1)
    fake_labels = torch.zeros(batch_size, 1)

    # ---------------------
    # Train Discriminator
    # ---------------------
    opt_d.zero_grad()

    # Real images
    real_preds = discriminator(real_images)
    d_loss_real = criterion(real_preds, real_labels)

    # Fake images (detach so Generator isn't updated here)
    z = torch.randn(batch_size, LATENT_DIM)
    fake_images = generator(z)
    fake_preds = discriminator(fake_images.detach())
    d_loss_fake = criterion(fake_preds, fake_labels)

    d_loss = d_loss_real + d_loss_fake
    d_loss.backward()
    opt_d.step()

    # ---------------------
    # Train Generator
    # ---------------------
    opt_g.zero_grad()

    fake_preds = discriminator(fake_images)              # No detach this time
    g_loss = criterion(fake_preds, real_labels)           # Generator wants D to say "real"
    g_loss.backward()
    opt_g.step()

    return d_loss.item(), g_loss.item()


# Simulated training loop
for epoch in range(5):
    dummy_real_batch = torch.rand(64, IMG_DIM) * 2 - 1   # Simulate [-1, 1] normalized images
    d_loss, g_loss = train_step(dummy_real_batch)
    print(f"Epoch {epoch+1} | D Loss: {d_loss:.4f} | G Loss: {g_loss:.4f}")
```

### Why GANs Are Hard to Train

Mode collapse — the Generator finds a small set of outputs that reliably fool the Discriminator and stops exploring, producing limited variety regardless of the input noise.

Non-convergence / oscillation — because two networks are optimized against each other rather than toward a shared objective, training can oscillate instead of settling into equilibrium.

Vanishing gradients — if the Discriminator becomes too good too early, it gives the Generator almost no useful gradient signal to learn from.

Sensitive hyperparameters — learning rate, architecture balance between G and D, and normalization choices all matter far more than in typical supervised training.

Practical mitigations include label smoothing, using LeakyReLU instead of ReLU in the Discriminator, batch normalization, and more stable objective variants like Wasserstein GAN (WGAN).

### Conditional GANs

A vanilla GAN generates from random noise with no control over what it generates. A Conditional GAN (cGAN) adds a label or condition y as extra input to both the Generator and Discriminator, giving control over the output class.

Generator:      G(z, y) → fake image of class y
Discriminator:  D(x, y) → is x a real image of class y?

For example, conditioned on the label "7", a cGAN trained on MNIST generates only images of the digit 7, rather than a random digit.

```py
class ConditionalGenerator(nn.Module):
    def __init__(self, latent_dim=100, num_classes=10, embed_dim=10, img_dim=784):
        super().__init__()
        self.label_embed = nn.Embedding(num_classes, embed_dim)
        self.net = nn.Sequential(
            nn.Linear(latent_dim + embed_dim, 256),
            nn.LeakyReLU(0.2),
            nn.Linear(256, img_dim),
            nn.Tanh()
        )

    def forward(self, z, labels):
        label_vec = self.label_embed(labels)              # (batch, embed_dim)
        combined = torch.cat([z, label_vec], dim=1)        # concat noise + label
        return self.net(combined)
```

This conditioning pattern — concatenating an embedded label or context vector into the input — is the same underlying idea used in text-to-image diffusion models, where the "condition" is a text embedding instead of a class label.

### Diffusion Models (Conceptual Overview)

Diffusion models are the technology behind most state-of-the-art image generators as of 2026. They are not typically implemented from scratch at the fresher/intern level, but understanding the concept is now a standard interview expectation.

### The Core Idea

Diffusion models learn to generate data by reversing a gradual noising process.

Forward process (fixed, not learned): Start with a real image and add a small amount of Gaussian noise, repeated over many steps (commonly hundreds to thousands), until the image becomes pure random noise.

```py
$$x_0 \rightarrow x_1 \rightarrow x_2 \rightarrow \dots \rightarrow x_T \approx \text{pure noise}$$
```

Reverse process (learned): Train a neural network to predict and remove a small amount of noise at each step, going from x_T back toward x_0. Once trained, generation starts from pure random noise and repeatedly applies the learned denoising step until a clean, realistic sample emerges.

Training:   real image → add noise (many steps) → pure noise
                              (model learns to reverse each step)

Generation: pure noise → remove noise (many steps) → new image

### Why Diffusion Models Displaced GANs for Image Generation

Training stability — diffusion models are trained with a simple, stable denoising loss (predict the noise that was added, essentially an MSE regression), unlike the adversarial minimax game in GANs, which is notoriously unstable.

Diversity — diffusion models don't suffer from mode collapse the way GANs do, producing a wider variety of outputs.

Trade-off — generation is slower than a GAN's single forward pass, since it requires many sequential denoising steps (though modern techniques have significantly reduced the number of steps needed).

### Where You'll Encounter This

Stable Diffusion, DALL·E, and Midjourney-class systems are all diffusion-based, typically conditioned on a text embedding (from a model like CLIP) at every denoising step so the output matches a prompt. As an AI engineer, you are far more likely to call these models through an API or fine-tune them than implement the diffusion process from scratch — but interviewers frequently ask you to explain the forward/reverse process conceptually.

### Applications: Anomaly Detection and Image Generation

### Anomaly Detection with Autoencoders

```py
import torch

def compute_reconstruction_error(model, x):
    """
    Higher error = more anomalous.
    Model should be trained ONLY on normal (non-anomalous) data.
    """
    model.eval()
    with torch.no_grad():
        x_hat, _ = model(x)
        error = torch.mean((x - x_hat) ** 2, dim=1)   # Per-sample MSE
    return error

def flag_anomalies(model, data, threshold):
    errors = compute_reconstruction_error(model, data)
    is_anomaly = errors > threshold
    return is_anomaly, errors

# Example usage
# threshold is typically set using the 95th/99th percentile of
# reconstruction error observed on a held-out set of known-normal data
```

This pattern is widely used in credit card fraud detection, network intrusion detection, and industrial equipment monitoring — anywhere labeled anomaly examples are scarce but normal examples are abundant.

### Image Generation Pipeline (Conceptual)

### Common Mistakes

Confusing a vanilla autoencoder with a VAE. A vanilla autoencoder's latent space has no guaranteed structure and cannot reliably generate new samples. Only a VAE (or GAN/diffusion model) is a true generative model in the sense of producing new, valid samples from scratch.

Forgetting .detach() when training the Discriminator. If you don't detach the Generator's output before feeding it to the Discriminator during the Discriminator's training step, gradients will flow back into the Generator unintentionally, wasting compute and causing incorrect updates.

Using an unstable learning rate for GANs. GANs are far more sensitive to learning rate than standard supervised models. A common professional default is a small learning rate (around 2e-4) with betas=(0.5, 0.999) for Adam.

Setting the KL weight to zero in a VAE. Without the KL term, a VAE degenerates into a regular autoencoder with an unstructured latent space, losing the ability to generate coherent new samples by sampling from N(0,1).

Assuming diffusion models must be implemented from scratch for interviews. Most interviewers want the conceptual forward/reverse noising explanation, not a full implementation — know the concept deeply, but don't over-invest in low-level diffusion code as a fresher.

### Interview Questions

### Beginner Level

What is an autoencoder and what is it used for?

An autoencoder is a neural network trained to reconstruct its input through a compressed bottleneck layer. It is used for dimensionality reduction, denoising, anomaly detection, and as a pretraining step for feature extraction.

What is the difference between an autoencoder and a VAE?

A vanilla autoencoder encodes an input into a single fixed latent vector, with no constraint on the shape of the latent space. A VAE encodes an input into a probability distribution (mean and variance), regularized to resemble a standard normal distribution, which allows sampling new, valid latent vectors to generate new data — something a vanilla autoencoder cannot reliably do.

What are the two networks in a GAN and what does each do?

The Generator takes random noise and produces fake data trying to look real. The Discriminator takes real or fake data and tries to correctly classify which is which. They are trained adversarially — improving one forces the other to improve.

### Intermediate Level

Why is the reparameterization trick necessary in a VAE?

Backpropagation requires differentiable operations, but sampling from a distribution is inherently random and not differentiable with respect to the distribution's parameters. The reparameterization trick expresses the sampled value z as a deterministic function of the learned parameters (μ, σ) and an independent random noise term ε, allowing gradients to flow through μ and σ normally while still producing a properly sampled z.

What is mode collapse in GANs and why does it happen?

Mode collapse occurs when the Generator learns to produce only a limited variety of outputs — often collapsing to a single output or a small cluster — because that output reliably fools the current Discriminator. It happens because the Generator's objective is only to fool the Discriminator, not to cover the full diversity of the real data distribution; if a narrow set of outputs achieves that, the Generator has no explicit incentive to explore further.

Explain the two terms in the VAE loss function and what would happen if you removed one.

The VAE loss has a reconstruction term (how well the decoded output matches the input) and a KL divergence term (how close the learned latent distribution is to a standard normal). Removing the reconstruction term would make the model ignore the actual input entirely, since there's no penalty for poor reconstructions. Removing the KL term turns the VAE into essentially a vanilla autoencoder — reconstructions may improve, but the latent space loses its smooth, samplable structure, so generating new data becomes unreliable.

### Advanced Level

Why do diffusion models tend to be more stable to train than GANs?

GANs rely on a minimax adversarial game between two competing networks, which has no guaranteed convergence point and is highly sensitive to the balance between Generator and Discriminator capacity. Diffusion models instead train a single network with a simple, well-behaved regression-style objective — predicting the noise added at each step — which behaves like standard supervised learning and does not suffer from the same adversarial instability.

How would you use an autoencoder for anomaly detection, and what is a key limitation of this approach?

Train the autoencoder only on normal data so it learns to reconstruct normal patterns well. At inference, compute the reconstruction error for new samples; high error suggests the sample doesn't match patterns the model learned, flagging it as anomalous. A key limitation is that if anomalies share significant structure with normal data, or if the model generalizes too well (a large enough bottleneck can still reconstruct unusual inputs reasonably), the reconstruction error may not clearly separate anomalies from normal samples, requiring careful bottleneck sizing and threshold tuning.

Compare autoencoders, GANs, and diffusion models across training stability, sample quality, and generation speed.

Autoencoders (and VAEs) are the most stable to train, using a simple reconstruction-based loss, but tend to produce blurrier, lower-quality samples due to the regularization pulling toward an average reconstruction. GANs can produce sharp, high-quality samples very quickly at inference (a single forward pass) but are notoriously unstable to train and prone to mode collapse. Diffusion models currently produce the highest quality and most diverse samples with stable training, but pay for it with slower generation, since they require many sequential denoising steps rather than a single pass.

### Practical Exercises

Exercise 1: Modify the vanilla Autoencoder class in this chapter to use convolutional layers (nn.Conv2d for the encoder, nn.ConvTranspose2d for the decoder) instead of fully-connected layers, appropriate for 28×28 grayscale images.

Exercise 2: Implement the KL divergence term of the VAE loss from scratch without using the closed-form formula — instead compute it by sampling and comparing the two distributions numerically, then verify your result matches the closed-form calculation.

Exercise 3: Extend the GAN training loop in this chapter to print the Discriminator's average confidence on real images and fake images separately each epoch, to help diagnose whether the Discriminator is becoming too strong too quickly.

Exercise 4: Using the ConditionalGenerator class, sketch out (in comments, not full code) how you would modify the Discriminator to also take the label as input, completing a full Conditional GAN.

Exercise 5: Write a short paragraph (in your own words) explaining why you cannot simply feed pure random noise into a Discriminator-only network and expect it to generate images — i.e., why you need a Generator at all.

### Mini Project: Anomaly Detector with a Denoising Autoencoder

```py
# anomaly_detector.py
# A denoising autoencoder trained to detect anomalies in tabular sensor data

import torch
import torch.nn as nn
import numpy as np

class DenoisingAutoencoder(nn.Module):
    """Autoencoder trained on noisy inputs, clean targets — learns robust features"""
    def __init__(self, input_dim, latent_dim=8):
        super().__init__()
        self.encoder = nn.Sequential(
            nn.Linear(input_dim, 32),
            nn.ReLU(),
            nn.Linear(32, latent_dim)
        )
        self.decoder = nn.Sequential(
            nn.Linear(latent_dim, 32),
            nn.ReLU(),
            nn.Linear(32, input_dim)
        )

    def forward(self, x):
        z = self.encoder(x)
        return self.decoder(z)


def add_noise(x, noise_factor=0.1):
    """Corrupt input with Gaussian noise for denoising training"""
    return x + noise_factor * torch.randn_like(x)


def generate_normal_sensor_data(n_samples=1000, n_features=6):
    """Simulate normal sensor readings clustered around fixed baselines"""
    baseline = np.array([20.0, 50.0, 1.0, 100.0, 0.5, 30.0])  # e.g. temp, humidity, etc.
    data = baseline + np.random.normal(0, 1, size=(n_samples, n_features))
    return torch.tensor(data, dtype=torch.float32)


def generate_anomalous_data(n_samples=50, n_features=6):
    """Simulate anomalous readings — shifted far from baseline"""
    baseline = np.array([20.0, 50.0, 1.0, 100.0, 0.5, 30.0])
    anomaly_shift = np.random.uniform(15, 30, size=(n_samples, n_features))
    data = baseline + anomaly_shift
    return torch.tensor(data, dtype=torch.float32)


def train_denoising_autoencoder(model, normal_data, epochs=200, lr=1e-3):
    optimizer = torch.optim.Adam(model.parameters(), lr=lr)
    criterion = nn.MSELoss()

    for epoch in range(epochs):
        noisy_input = add_noise(normal_data)
        optimizer.zero_grad()
        reconstructed = model(noisy_input)
        loss = criterion(reconstructed, normal_data)   # Reconstruct the CLEAN target
        loss.backward()
        optimizer.step()

        if (epoch + 1) % 50 == 0:
            print(f"Epoch {epoch+1}/{epochs} | Loss: {loss.item():.4f}")

    return model


def detect_anomalies(model, data, threshold):
    model.eval()
    with torch.no_grad():
        reconstructed = model(data)
        errors = torch.mean((data - reconstructed) ** 2, dim=1)
    is_anomaly = errors > threshold
    return is_anomaly, errors


def main():
    torch.manual_seed(42)

    # Step 1: Generate training data (normal only)
    normal_data = generate_normal_sensor_data(n_samples=1000)

    # Step 2: Train the denoising autoencoder
    model = DenoisingAutoencoder(input_dim=6, latent_dim=3)
    print("Training denoising autoencoder on normal sensor data...\n")
    model = train_denoising_autoencoder(model, normal_data, epochs=200)

    # Step 3: Determine anomaly threshold using normal data's error distribution
    model.eval()
    with torch.no_grad():
        normal_reconstructed = model(normal_data)
        normal_errors = torch.mean((normal_data - normal_reconstructed) ** 2, dim=1)
    threshold = torch.quantile(normal_errors, 0.99).item()
    print(f"\nAnomaly threshold (99th percentile of normal error): {threshold:.4f}")

    # Step 4: Test on a mix of normal and anomalous data
    test_normal = generate_normal_sensor_data(n_samples=20)
    test_anomalous = generate_anomalous_data(n_samples=20)
    test_data = torch.cat([test_normal, test_anomalous], dim=0)
    true_labels = torch.cat([torch.zeros(20), torch.ones(20)])   # 0=normal, 1=anomaly

    is_anomaly, errors = detect_anomalies(model, test_data, threshold)

    # Step 5: Report results
    correct = (is_anomaly.int() == true_labels.int()).sum().item()
    accuracy = correct / len(true_labels)

    print(f"\n{'='*50}")
    print("  ANOMALY DETECTION RESULTS")
    print(f"{'='*50}")
    print(f"Detection accuracy: {accuracy:.2%}")
    print(f"\nSample-level results (first 10 test points):")
    for i in range(10):
        status = "ANOMALY" if is_anomaly[i] else "normal"
        true_status = "ANOMALY" if true_labels[i] == 1 else "normal"
        match = "✓" if is_anomaly[i].item() == bool(true_labels[i]) else "✗"
        print(f"  Sample {i:2d} | Error: {errors[i]:.4f} | "
              f"Predicted: {status:8s} | Actual: {true_status:8s} {match}")


if __name__ == "__main__":
    main()
```

What this project teaches:

- Training an autoencoder with a denoising objective for robustness

- Using reconstruction error as an anomaly score

- Setting a data-driven threshold using percentile statistics on known-normal data

- Evaluating an unsupervised detector against ground-truth labels

### Chapter Summary

- Autoencoders compress data through a bottleneck and reconstruct it, learning non-linear structure useful for compression, denoising, and anomaly detection

- Vanilla autoencoders have no guarantee of a meaningful, samplable latent space

- VAEs learn a distribution over the latent space (mean and variance per input), regularized toward N(0,1) via KL divergence, enabling true generation by sampling

- The reparameterization trick makes sampling differentiable by expressing z = μ + σ·ε

- GANs train a Generator and Discriminator adversarially; the Generator learns to fool the Discriminator, and both improve together

- GANs produce sharp samples fast but are unstable to train and prone to mode collapse

- Conditional GANs add a label/context input to control what is generated

- Diffusion models learn to reverse a gradual noising process; they are more stable than GANs and currently produce state-of-the-art image quality, at the cost of slower, multi-step generation

- Autoencoders are widely used in production for anomaly detection via reconstruction error

### Cheat Sheet

# Autoencoder
z = encoder(x)
x_hat = decoder(z)
loss = MSE(x, x_hat)

# VAE
mu, logvar = encoder(x)
z = mu + exp(0.5*logvar) * randn_like(mu)   # reparameterization trick
x_hat = decoder(z)
loss = recon_loss + KL(N(mu, sigma^2) || N(0,1))

# GAN
# Discriminator step
d_loss = BCE(D(real), 1) + BCE(D(G(z).detach()), 0)

# Generator step
g_loss = BCE(D(G(z)), 1)     # G wants D to think fakes are real

# Anomaly detection with autoencoder
error = mean((x - reconstruct(x))**2)
is_anomaly = error > threshold   # threshold from normal-data error distribution

# Diffusion (conceptual)
forward:  x0 → x1 → ... → xT (add noise each step)
reverse:  xT → ... → x1 → x0 (model predicts/removes noise each step)

### Revision Notes

- Autoencoder bottleneck forces compressed, non-trivial representation — prevents identity mapping

- VAE = Autoencoder + probabilistic latent space + KL regularization → enables generation

- Reparameterization trick: z = μ + σ·ε makes sampling differentiable

- GAN = Generator (fools) vs Discriminator (detects) — adversarial minimax game

- Always .detach() fake images when training the Discriminator, not when training the Generator

- Mode collapse = Generator produces limited variety; a known GAN failure mode

- Conditional GAN = label/context concatenated into Generator and Discriminator inputs

- Diffusion models: forward process adds noise (fixed), reverse process removes noise (learned)

- Diffusion > GAN for training stability and sample diversity; GAN > Diffusion for generation speed

- Reconstruction error from an autoencoder trained on normal data = practical anomaly score

### Recommended Free Resources

- Kingma & Welling, "Auto-Encoding Variational Bayes" (original VAE paper): https://arxiv.org/abs/1312.6114

- Goodfellow et al., "Generative Adversarial Networks" (original GAN paper): https://arxiv.org/abs/1406.2661

- Ho et al., "Denoising Diffusion Probabilistic Models": https://arxiv.org/abs/2006.11239

- PyTorch DCGAN Tutorial (official): https://pytorch.org/tutorials/beginner/dcgan_faces_tutorial.html

- Lilian Weng's blog — "What are Diffusion Models?": https://lilianweng.github.io/posts/2021-07-11-diffusion-models/

### Assignment

Build a Fashion Anomaly Detector using the mini-project pattern from this chapter:

- Simulate or use a real small tabular/image dataset representing "normal" product images or sensor readings (e.g., FashionMNIST filtered to a single class)

- Train a denoising autoencoder on normal-only data

- Determine a threshold using the 95th and 99th percentile of reconstruction error separately, and compare how the choice of percentile affects false positive/negative rates

- Test against a mixed set including deliberately corrupted or out-of-class samples

- Report precision, recall, and F1 score for anomaly detection (not just raw accuracy) — tie this back to what you learned about evaluation metrics in Part 5

CHECKPOINT: Current Position: Part 8 → Chapter 57 Complete Next: Part 8 → Chapter 58: Transformers Architecture

Type "Continue" to proceed to Chapter 58.

