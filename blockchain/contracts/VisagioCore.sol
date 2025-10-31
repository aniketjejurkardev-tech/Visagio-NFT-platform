// SPDX-License-Identifier: MIT
pragma solidity ^0.8.8;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/interfaces/IERC20.sol";

error Insufficient_VGSToken();
error Not_Owner_Of_NFT();
error NFT_Not_For_Sale();

contract VisagioCore is ERC721URIStorage, Ownable {
    uint256 public mintPrice;
    uint256 private _currentTokenId = 0;
    IERC20 public VGSToken;

    struct Sale {
        uint256 tokenId;
        address seller;
        uint256 price;
        bool isForSale;
    }

    struct Offer {
        uint256 tokenId;
        address buyer;
        uint256 offerPrice;
        bool accepted;
    }

    mapping(uint256 => Sale) public sales;
    mapping(uint256 => Offer[]) public offers;

    constructor(uint256 _mintPrice, address _VGSToken) ERC721("Visagio Faces", "VFACE") {
        mintPrice = _mintPrice;
        VGSToken = IERC20(_VGSToken);
    }

    function mintNFT(string memory tokenURI_) external returns (uint256) {
        if (VGSToken.balanceOf(msg.sender) < mintPrice) revert Insufficient_VGSToken();
        VGSToken.transferFrom(msg.sender, address(this), mintPrice);

        _currentTokenId++;
        uint256 newTokenId = _currentTokenId;

        _mint(msg.sender, newTokenId);
        _setTokenURI(newTokenId, tokenURI_);
        return newTokenId;
    }

    function transferNFT(address to, uint256 tokenId) external {
        if (msg.sender != ownerOf(tokenId)) revert Not_Owner_Of_NFT();
        _transfer(msg.sender, to, tokenId);
    }

    function listForSale(uint256 tokenId, uint256 price) external {
        if (msg.sender != ownerOf(tokenId)) revert Not_Owner_Of_NFT();
        sales[tokenId] = Sale(tokenId, msg.sender, price, true);
    }

    function cancelSale(uint256 tokenId) external {
        if (msg.sender != ownerOf(tokenId)) revert Not_Owner_Of_NFT();
        delete sales[tokenId];
    }

    function modifySale(uint256 tokenId, uint256 newPrice) external {
        if (msg.sender != ownerOf(tokenId)) revert Not_Owner_Of_NFT();

        Sale storage sale = sales[tokenId];
        require(sale.isForSale, "NFT not listed for sale");

        sale.price = newPrice;
    }

    function buyNFT(uint256 tokenId) external {
        Sale memory sale = sales[tokenId];
        if (sale.seller == address(0) || !sale.isForSale) revert NFT_Not_For_Sale();

        if (VGSToken.balanceOf(msg.sender) < sale.price) revert Insufficient_VGSToken();

        VGSToken.transferFrom(msg.sender, sale.seller, sale.price);
        _transfer(sale.seller, msg.sender, tokenId);
        delete sales[tokenId];
    }

    function makeOffer(uint256 tokenId, uint256 offerPrice) external {
        if (VGSToken.balanceOf(msg.sender) < offerPrice) revert Insufficient_VGSToken();

        Offer[] storage tokenOffers = offers[tokenId];
        bool modified = false;
        for (uint256 i = 0; i < tokenOffers.length; i++) {
            if (tokenOffers[i].buyer == msg.sender) {
                tokenOffers[i].offerPrice = offerPrice;
                modified = true;
                break;
            }
        }

        if (!modified) {
            tokenOffers.push(Offer(tokenId, msg.sender, offerPrice, false));
        }
    }

    function acceptOffer(uint256 tokenId, uint256 offerIndex) external {
        if (ownerOf(tokenId) != msg.sender) revert Not_Owner_Of_NFT();

        Offer storage offer = offers[tokenId][offerIndex];
        require(!offer.accepted, "Offer already accepted");

        VGSToken.transferFrom(offer.buyer, msg.sender, offer.offerPrice);
        _transfer(msg.sender, offer.buyer, tokenId);

        offer.accepted = true;
        delete offers[tokenId];
    }

    function rejectOffer(uint256 tokenId) external {
        if (ownerOf(tokenId) != msg.sender) revert Not_Owner_Of_NFT();

        delete offers[tokenId];
    }

    function revokeOffer(uint256 tokenId) external {
        Offer[] storage tokenOffers = offers[tokenId];
        bool found = false;

        for (uint256 i = 0; i < tokenOffers.length; i++) {
            if (tokenOffers[i].buyer == msg.sender) {
                tokenOffers[i] = tokenOffers[tokenOffers.length - 1];
                tokenOffers.pop();
                found = true;
                break;
            }
        }

        require(found, "No offer found for sender");
    }

    function getOffers(uint256 tokenId) external view returns (Offer[] memory) {
        return offers[tokenId];
    }

    function getCurrentTokenId() external view returns (uint256) {
        return _currentTokenId;
    }
}
