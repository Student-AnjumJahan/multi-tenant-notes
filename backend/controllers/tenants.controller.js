import Tenant from "../models/Tenant.js";

export const upgradePlan = async (req, res) => {
  const { slug } = req.params;
  const tenant = await Tenant.findOne({ slug });

  if (!tenant) return res.status(404).json({ message: "Tenant not found" });

  tenant.plan = "Pro";
  await tenant.save();

  res.json({ message: "Subscription upgraded to Pro", tenant });
};
