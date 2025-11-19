const dayjs = require("dayjs");
const db = require("./data");
const {
    getCartValue,
    getTotalItems,
    hasApplicableCategory,
    hasExcludedCategory
} = require("./utils/validator");

const { calculateDiscount } = require("./utils/discount");
function checkUsageLimit(userId, coupon) {
    const usage = db.userUsage[userId]?.[coupon.code] || 0;
    return usage < (coupon.usageLimitPerUser || Infinity);
}
function isEligible(coupon, user, cart) {
    const e = coupon.eligibility || {};

    const cartValue = getCartValue(cart);
    const totalItems = getTotalItems(cart);
    if (e.allowedUserTiers && !e.allowedUserTiers.includes(user.userTier))
        return false;
    if (e.minLifetimeSpend && user.lifetimeSpend < e.minLifetimeSpend)
        return false;
    if (e.minOrdersPlaced && user.ordersPlaced < e.minOrdersPlaced)
        return false;
    if (e.firstOrderOnly && user.ordersPlaced !== 0)
        return false;
    if (e.allowedCountries && !e.allowedCountries.includes(user.country))
        return false;
    if (e.minCartValue && cartValue < e.minCartValue)
        return false;
    if (e.minItemsCount && totalItems < e.minItemsCount)
        return false;
    if (e.applicableCategories &&
        !hasApplicableCategory(cart, e.applicableCategories))
        return false;
    if (e.excludedCategories &&
        hasExcludedCategory(cart, e.excludedCategories))
        return false;
    return true;
}
function computeDiscount(coupon, cartValue) {
    return calculateDiscount(coupon, cartValue);
}
function getBestCoupon(user, cart) {
    const now = dayjs();
    const cartValue = getCartValue(cart);

    let eligibleCoupons = [];

    for (const coupon of db.coupons) {
        const start = dayjs(coupon.startDate);
        const end = dayjs(coupon.endDate);

        if (!(start.isBefore(now) || start.isSame(now))) continue;
        if (!(end.isAfter(now) || end.isSame(now))) continue;
        if (!checkUsageLimit(user.userId, coupon)) continue;
        if (!isEligible(coupon, user, cart)) continue;
        const discount = computeDiscount(coupon, cartValue);
        eligibleCoupons.push({ coupon, discount });
    }
    if (eligibleCoupons.length === 0) return null;
eligibleCoupons.sort((a, b) => {
        if (b.discount !== a.discount)
            return b.discount - a.discount;

        if (a.coupon.endDate !== b.coupon.endDate)
            return new Date(a.coupon.endDate) - new Date(b.coupon.endDate);

        return a.coupon.code.localeCompare(b.coupon.code);
    });

    return eligibleCoupons[0];
}

module.exports = {
    getBestCoupon,
    computeDiscount,
    isEligible,
    checkUsageLimit
};
