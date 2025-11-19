function calculateDiscount(coupon, cartValue) {
    if (!coupon || !cartValue || cartValue <= 0) return 0;

    const type = (coupon.discountType || '').toUpperCase();
    const val = Number(coupon.discountValue) || 0;

    if (type === 'FLAT') {
        return Math.min(val, cartValue);
    }

    if (type === 'PERCENT' || type === 'PERCENTAGE') {
        let amount = (val / 100) * cartValue;
        if (coupon.maxDiscount) {
            amount = Math.min(amount, Number(coupon.maxDiscount));
        }
        return amount;
    }
    return 0;
}module.exports = { calculateDiscount };
