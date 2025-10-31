const { ethers, network } = require("hardhat");
const { verify } = require("../utils/verify");

module.exports = async ({ getNamedAccounts, deployments }) => {
  const { deploy } = deployments;
  const { deployer } = await getNamedAccounts();

  console.log("Deployer:", deployer);

  const price = ethers.utils.parseEther("0.0001");
  const initialSupply = ethers.utils.parseUnits("10000000", 18);
  const chainId = network.config.chainId;

  const visagioCoin = await deploy("VisagioCoin", {
    from: deployer,
    args: [initialSupply, price],
    log: true,
    autoMine: true,
  });

  console.log("VisagioCoin deployed at:", visagioCoin.address);

  if (chainId != 31337) {
    await verify(visagioCoin.address, [initialSupply, price]);
  }
};

module.exports.tags = ["Visagio"];
