// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

contract ECommerce {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    // list product
    function listProduct(
        string memory _name,
        string memory _image,
        string memory _description,
        uint256 _price
    ) public {
        // TODO: implement
    }

    // Buy Product
    function buyProduct(uint256 _id) public payable {
        // TODO: implement
    }

    // Withdraw Funds
    function withdrawFunds() public {
        // TODO: implement
    }

}
