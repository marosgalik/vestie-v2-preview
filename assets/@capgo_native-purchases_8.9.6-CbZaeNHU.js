var e=`diff --git a/node_modules/@capgo/native-purchases/android/src/main/java/ee/forgr/nativepurchases/NativePurchasesPlugin.java b/node_modules/@capgo/native-purchases/android/src/main/java/ee/forgr/nativepurchases/NativePurchasesPlugin.java
index 49189fb..4e3fb1d 100644
--- a/node_modules/@capgo/native-purchases/android/src/main/java/ee/forgr/nativepurchases/NativePurchasesPlugin.java
+++ b/node_modules/@capgo/native-purchases/android/src/main/java/ee/forgr/nativepurchases/NativePurchasesPlugin.java
@@ -590,9 +590,18 @@ public class NativePurchasesPlugin extends Plugin {
                             );
                             NativePurchasesLog.d(TAG, "Purchases count: " + (purchases != null ? purchases.size() : 0));
                             NativePurchasesLog.i(NativePurchasesPlugin.TAG, "onPurchasesUpdated" + billingResult);
-                            if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK && purchases != null) {
+                            if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK && purchases != null && !purchases.isEmpty()) {
                                 NativePurchasesLog.d(TAG, "Purchase update successful, processing first purchase");
                                 handlePurchase(purchases.get(0), purchaseCall);
+                            } else if (
+                                billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK &&
+                                purchaseCall != null &&
+                                purchaseCall.getString("oldPurchaseToken") != null
+                            ) {
+                                // Vestie: zmena plánu prešla, ale Google nový nákup neposlal; appka si ho načíta cez getPurchases.
+                                JSObject replaced = new JSObject();
+                                replaced.put("replaced", true);
+                                purchaseCall.resolve(replaced);
                             } else {
                                 NativePurchasesLog.d(TAG, "Purchase update failed or purchases is null");
                                 NativePurchasesLog.i(NativePurchasesPlugin.TAG, "onPurchasesUpdated" + billingResult);
@@ -723,6 +732,10 @@ public class NativePurchasesPlugin extends Plugin {
         final String accountIdentifier = appAccountToken != null && !appAccountToken.isEmpty() ? appAccountToken : null;
         boolean isConsumable = call.getBoolean("isConsumable", false);
         boolean autoAcknowledgePurchases = call.getBoolean("autoAcknowledgePurchases", true);
+        // Vestie: zmena základného plánu toho istého predplatného (SubscriptionUpdateParams).
+        final String oldPurchaseToken = call.getString("oldPurchaseToken");
+        final int replacementMode = call.getInt("replacementMode", BillingFlowParams.SubscriptionUpdateParams.ReplacementMode.WITHOUT_PRORATION);
+        final boolean replacing = oldPurchaseToken != null && !oldPurchaseToken.isEmpty();
 
         NativePurchasesLog.d(TAG, "Product identifier: " + productIdentifier);
         NativePurchasesLog.d(TAG, "Plan identifier: " + planIdentifier);
@@ -822,9 +835,19 @@ public class NativePurchasesPlugin extends Plugin {
                                 for (ProductDetails.SubscriptionOfferDetails offerDetails : productDetailsItem.getSubscriptionOfferDetails()) {
                                     NativePurchasesLog.d(TAG, "Checking offer: " + offerDetails.getBasePlanId());
                                     if (offerDetails.getBasePlanId().equals(planIdentifier)) {
-                                        selectedOfferDetails = offerDetails;
+                                        boolean hasFreePhase = false;
+                                        for (ProductDetails.PricingPhase phase : offerDetails.getPricingPhases().getPricingPhaseList()) {
+                                            if (phase.getPriceAmountMicros() == 0L) hasFreePhase = true;
+                                        }
+                                        if (replacing) {
+                                            // Vestie: pri zmene plánu ponuka samotného plánu (bez skúšky), tú Google pri zmene ponúka vždy.
+                                            if (selectedOfferDetails == null || offerDetails.getOfferId() == null) selectedOfferDetails = offerDetails;
+                                            if (offerDetails.getOfferId() == null) break;
+                                            continue;
+                                        }
+                                        if (selectedOfferDetails == null || hasFreePhase) selectedOfferDetails = offerDetails;
                                         NativePurchasesLog.d(TAG, "Found matching plan: " + planIdentifier);
-                                        break;
+                                        if (hasFreePhase) break;
                                     }
                                 }
                                 if (selectedOfferDetails == null) {
@@ -876,6 +899,15 @@ public class NativePurchasesPlugin extends Plugin {
                         if (accountIdentifier != null && !accountIdentifier.isEmpty()) {
                             billingFlowBuilder.setObfuscatedAccountId(accountIdentifier);
                         }
+                        if (replacing && productType.equals("subs")) {
+                            billingFlowBuilder.setSubscriptionUpdateParams(
+                                BillingFlowParams.SubscriptionUpdateParams.newBuilder()
+                                    .setOldPurchaseToken(oldPurchaseToken)
+                                    .setSubscriptionReplacementMode(replacementMode)
+                                    .build()
+                            );
+                            NativePurchasesLog.d(TAG, "Subscription replacement mode: " + replacementMode);
+                        }
                         BillingFlowParams billingFlowParams = billingFlowBuilder.build();
                         // Launch the billing flow
                         NativePurchasesLog.d(TAG, "Launching billing flow");
`;export{e as default};