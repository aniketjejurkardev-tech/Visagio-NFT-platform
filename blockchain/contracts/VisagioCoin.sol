// SPDX-License-Identifier: MIT
pragma solidity ^0.8.8;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract VisagioCoin is ERC20, Ownable {
    uint256 public tokenPrice;

    constructor(uint256 initialSupply, uint256 _tokenPrice) ERC20("VisagioCoin", "VGS") {
        _mint(msg.sender, initialSupply);
        tokenPrice = _tokenPrice;
    }

    /// @notice Owner can mint more tokens
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    /// @notice Users can buy tokens by sending ETH
    function buyTokens() external payable {
        require(msg.value > 0, "Send ETH to buy tokens");

        uint256 amountToBuy = (msg.value * 1e18) / tokenPrice; // 18 decimals
        require(balanceOf(owner()) >= amountToBuy, "Not enough tokens in contract");

        _transfer(owner(), msg.sender, amountToBuy);
    }

    /// @notice Owner can withdraw ETH collected
    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}
