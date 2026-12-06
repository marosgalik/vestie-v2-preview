var e=`diff --git a/node_modules/@capgo/native-purchases/android/src/main/java/ee/forgr/nativepurchases/NativePurchasesPlugin.java b/node_modules/@capgo/native-purchases/android/src/main/java/ee/forgr/nativepurchases/NativePurchasesPlugin.java
index 49189fb..8de59d4 100644
--- a/node_modules/@capgo/native-purchases/android/src/main/java/ee/forgr/nativepurchases/NativePurchasesPlugin.java
+++ b/node_modules/@capgo/native-purchases/android/src/main/java/ee/forgr/nativepurchases/NativePurchasesPlugin.java
@@ -822,9 +822,13 @@ public class NativePurchasesPlugin extends Plugin {
                                 for (ProductDetails.SubscriptionOfferDetails offerDetails : productDetailsItem.getSubscriptionOfferDetails()) {
                                     NativePurchasesLog.d(TAG, "Checking offer: " + offerDetails.getBasePlanId());
                                     if (offerDetails.getBasePlanId().equals(planIdentifier)) {
-                                        selectedOfferDetails = offerDetails;
+                                        boolean hasFreePhase = false;
+                                        for (ProductDetails.PricingPhase phase : offerDetails.getPricingPhases().getPricingPhaseList()) {
+                                            if (phase.getPriceAmountMicros() == 0L) hasFreePhase = true;
+                                        }
+                                        if (selectedOfferDetails == null || hasFreePhase) selectedOfferDetails = offerDetails;
                                         NativePurchasesLog.d(TAG, "Found matching plan: " + planIdentifier);
-                                        break;
+                                        if (hasFreePhase) break;
                                     }
                                 }
                                 if (selectedOfferDetails == null) {
`;export{e as default};