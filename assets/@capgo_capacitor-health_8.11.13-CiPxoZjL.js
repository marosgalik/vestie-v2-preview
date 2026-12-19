var e=`diff --git a/node_modules/@capgo/capacitor-health/android/src/main/java/app/capgo/plugin/health/HealthPlugin.kt b/node_modules/@capgo/capacitor-health/android/src/main/java/app/capgo/plugin/health/HealthPlugin.kt
index fab7733..62cab5f 100644
--- a/node_modules/@capgo/capacitor-health/android/src/main/java/app/capgo/plugin/health/HealthPlugin.kt
+++ b/node_modules/@capgo/capacitor-health/android/src/main/java/app/capgo/plugin/health/HealthPlugin.kt
@@ -181,6 +181,19 @@ class HealthPlugin : Plugin() {
         }
     }
 
+    /**
+     * Vestie (patches/): zruší všetky povolenia appky v Health Connect, keď ho človek v appke odpojí alebo vymaže všetky
+     * údaje (audit I-07). Inak by povolenie na čítanie ostalo, kým ho človek sám nezruší v nastaveniach Health Connect.
+     */
+    @PluginMethod
+    fun revokeAllPermissions(call: PluginCall) {
+        call.launchSafely {
+            val client = getClientOrReject(this) ?: return@launchSafely
+            client.permissionController.revokeAllPermissions()
+            resolve()
+        }
+    }
+
     @PluginMethod
     fun readSamples(call: PluginCall) {
         val identifier = call.getString("dataType")
diff --git a/node_modules/@capgo/capacitor-health/dist/esm/definitions.d.ts b/node_modules/@capgo/capacitor-health/dist/esm/definitions.d.ts
index 40a053d..819ac34 100644
--- a/node_modules/@capgo/capacitor-health/dist/esm/definitions.d.ts
+++ b/node_modules/@capgo/capacitor-health/dist/esm/definitions.d.ts
@@ -288,6 +288,8 @@ export interface HealthPlugin {
      * @throws An error if Health Connect settings cannot be opened
      */
     openHealthConnectSettings(): Promise<void>;
+    /** Vestie (patches/): zruší všetky povolenia appky v Health Connect (iba Android). */
+    revokeAllPermissions(): Promise<void>;
     /**
      * Shows the app's privacy policy for Health Connect (Android only).
      * On iOS, this method does nothing.
`;export{e as default};