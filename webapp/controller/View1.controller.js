sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("antric.info.shoppingcart.controller.View1", {

        /* ================= INIT ================= */
        onInit: function () {
            var oView = this.getView();

            // Main model (categories + products)
            var oMainModel = new JSONModel();
            oMainModel.loadData("model/data.json");
            oView.setModel(oMainModel);

            // Products model (filtered)
            var oProductsModel = new JSONModel({
                products: []
            });
            oView.setModel(oProductsModel, "productsModel");

            // Detail model
            var oDetailModel = new JSONModel({});
            oView.setModel(oDetailModel, "detailModel");
        },

        /* ================= CATEGORY CLICK ================= */
        onCategorySelect: function (oEvent) {
            var oView = this.getView();

            // Selected category
            var oCategory = oEvent
                .getParameter("listItem")
                .getBindingContext()
                .getObject();

            var sCategoryId = oCategory.categoryId;

            // Get all products
            var aAllProducts = oView.getModel().getProperty("/products");

            // Filter products by categoryId
            var aFilteredProducts = aAllProducts.filter(function (oProduct) {
                return oProduct.categoryId === sCategoryId;
            });

            // Set filtered products
            oView.getModel("productsModel").setData({
                products: aFilteredProducts
            });

            // Navigate to Products page
            this.byId("splitApp").toMaster(this.byId("productMasterPage"));
        },

        /* ================= BACK ================= */
        onBackToCategories: function () {
            this.byId("splitApp").toMaster(this.byId("categoryPage"));
        },

        /* ================= PRODUCT CLICK ================= */
        onProductSelect: function (oEvent) {

            var oProduct = oEvent
                .getParameter("listItem")
                .getBindingContext("productsModel")
                .getObject();

            this.getView()
                .getModel("detailModel")
                .setData(oProduct);

            this.byId("splitApp").toDetail(this.byId("productDetailPage"));
        }
    });
});









