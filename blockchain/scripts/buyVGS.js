const { ethers } = require("hardhat");

async function main() {
  const accounts = await ethers.getSigners();

  // Use account at index 1 (not deployer at index 0)
  const buyer = accounts[1];
  console.log("Buyer address:", buyer.address);

  // Connect to deployed visagioCoin contract
  const visagioCoin = await ethers.getContract("VisagioCoin");

  // Amount of ETH to spend (0.1 ETH)
  const ethAmount = ethers.utils.parseEther("10");

  // Execute buyTokens function from the buyer account
  const tx = await visagioCoin.connect(buyer).buyTokens({ value: ethAmount });
  await tx.wait();

  console.log(`Bought VGS tokens using 2 ETH from ${buyer.address}`);

  // Check buyer's AVC balance
  const balance = await visagioCoin.balanceOf(buyer.address);
  console.log("Buyer's VGS balance:", ethers.utils.formatUnits(balance, 18));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
