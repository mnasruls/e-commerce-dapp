// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

contract ECommerce {
    address public owner;

    struct Product {
        uint256 id;
        string name;
        string category;
        string image;
        uint256 price;
        uint256 rating;
        uint256 stock;
    }

    struct Order {
        uint256 time;
        Product product;
    }

    mapping (uint256 => Product) public products;
    mapping (address => uint256) public orderCount;
    mapping (address => mapping (uint256 => Order)) public orders;

    event BuyProduct(address buyer, uint256 orderId, uint256 itemId);
    event ListProduct(string name, uint256 price, uint256 quantity);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    // list product
    function listProduct(
        uint256 _id,
        string memory _name,
        string memory _category,
        string memory _image,
        uint256 _price,
        uint256 _rating,
        uint256 _stock
    ) public onlyOwner {
        Product memory product = Product(_id, _name, _category, _image, _price, _rating, _stock);
        products[_id] = product;
        emit ListProduct(_name, _price, _stock);
    }

    // Buy Product
    function buyProduct(uint256 _id) public payable {
        Product memory product = products[_id];
        require(product.stock > 0, "Product out of stock");
        require(msg.value >= product.price, "Insufficient funds");

        Order memory order = Order(block.timestamp, product);

        orderCount[msg.sender]++;
        orders[msg.sender][orderCount[msg.sender]] = order;

        // Update product stock
        product.stock--;
        products[_id] = product;

        emit BuyProduct(msg.sender, orderCount[msg.sender], _id);
    }

    // Withdraw Funds
    function withdrawFunds() public onlyOwner {
        require(msg.sender == owner, "Only owner can withdraw funds");
        (bool success, ) = owner.call{value: address(this).balance}("");
        require(success, "Withdrawal failed");
    }

}
