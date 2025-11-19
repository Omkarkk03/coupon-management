const express = require("express");
const router = express.Router();
const db = require("../data");
const { getBestCoupon } = require("../couponService");
router.post("/create", (req, res) => {
    const coupon = req.body;

    const exists = db.coupons.find(c => c.code === coupon.code);
    if (exists) {
        return res.status(400).json({ message: "Coupon code exists" });
    }

    db.coupons.push(coupon);
    return res.json({ message: "Coupon created", coupon });
});
router.post("/best", (req, res) => {
    const { user, cart } = req.body;

    const best = getBestCoupon(user, cart);

    return res.json({ bestCoupon: best });
});
router.get("/", (req, res) => {
    res.json(db.coupons);
});
module.exports = router;
