# 🪙 Visagio — Decentralized NFT Platform

**Visagio** is a full-stack decentralized NFT marketplace where users can **mint NFTs**, **trade them**, and **make offers** using the platform’s native ERC20 token **VGS**.  
It combines **smart contracts (Solidity + Hardhat)**, **decentralized storage (IPFS)**, and a modern **Next.js frontend** for a seamless Web3 experience.

🔗 **Live Demo:** [https://visagio.vercel.app](https://visagio.vercel.app)

---

## 🚀 Overview

Visagio showcases the power of blockchain and Web3 by enabling users to:

- 🖼️ Mint NFTs dynamically (random trait generation using eyes, mouth, and object layers)
- 💰 Make and manage offers with the **VGS** ERC20 token
- 🔄 Buy and sell NFTs securely on-chain
- 📜 Track all activities from their personal profile dashboard

---

## 🧩 Tech Stack

| Layer               | Technologies                                                      |
| ------------------- | ----------------------------------------------------------------- |
| **Frontend**        | Next.js, TypeScript, Tailwind CSS, ShadCN, Viem, Wagmi, Ethers.js |
| **Smart Contracts** | Solidity, Hardhat, ERC20 (VGS), ERC721                            |
| **Storage**         | Pinata IPFS                                                       |
| **Database**        | Aiven MySQL                                                       |
| **Network**         | Sepolia Test Network                                              |

---

## 🧠 Key Features

- 🔹 Custom ERC20 token (**VGS**) for all marketplace transactions
- 🔹 ERC721 NFT minting with randomized traits (eyes, mouth, object)
- 🔹 Offers, purchases, and marketplace trading
- 🔹 Secure storage on **Pinata IPFS**
- 🔹 Wallet authentication & JWT-based session management
- 🔹 **Aiven MySQL** database integration for quick and efficient data fetching

---

## ⚙️ Setup (Quick Start)

1️⃣ **Clone the repository**

```bash
git clone https://github.com/aniketjejurkardev-tech/Visagio-NFT-Platform.git
cd Visagio-NFT-Platform
```

2️⃣ **Install dependencies**

```bash
cd frontend && npm install
cd ../blockchain && npm install
```

3️⃣ **Run the frontend**

```bash
cd frontend
npm run dev
```

4️⃣ **Deploy smart contracts**

```bash
cd ../blockchain
npx hardhat run scripts/deploy.js --network sepolia
```
