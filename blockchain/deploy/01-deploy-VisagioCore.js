const { ethers, network } = require("hardhat");
const { verify } = require("../utils/verify");

module.exports = async ({ getNamedAccounts, deployments }) => {
  const { deploy } = deployments;
  const { deployer } = await getNamedAccounts();

  const mintPrice = ethers.utils.parseEther("10");
  const chainId = network.config.chainId;

  const visagioCoin = await deployments.get("VisagioCoin");
  const vgsTokenAddress = visagioCoin.address;
  console.log("VisagioCoin address:", vgsTokenAddress);

  const visagioCore = await deploy("VisagioCore", {
    from: deployer,
    args: [mintPrice, vgsTokenAddress],
    log: true,
    autoMine: true,
  });

  console.log("VisagioCore deployed at:", visagioCore.address);

  if (chainId != 31337) {
    await verify(visagioCore.address, [mintPrice, vgsTokenAddress]);
  }
};

module.exports.tags = ["Visagio"];
