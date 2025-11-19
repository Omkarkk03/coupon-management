function getCartValue(cart) {
    return cart.items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
    );
}
function getTotalItems(cart) {
    return cart.items.reduce(
        (sum, item) => sum + item.quantity,
        0
    );
}
function hasApplicableCategory(cart, categories) {
    return cart.items.some(item => categories.includes(item.category));
}
function hasExcludedCategory(cart, categories) {
    return cart.items.some(item => categories.includes(item.category));
}
module.exports = {
    getCartValue,
    getTotalItems,
    hasApplicableCategory,
    hasExcludedCategory
};
