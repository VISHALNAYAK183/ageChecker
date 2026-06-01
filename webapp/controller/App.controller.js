sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";
    return Controller.extend(
        "demo.age.agechecker.controller.App",
    {
        onCheckEligibility: function () {     
            var sName =
                this.byId("candidateName")
                    .getValue();

            var nAge = parseInt(
                this.byId("candidateAge")
                    .getValue()
            );      
            if (!sName || !nAge) {
                MessageToast.show(
                    "Please enter all details"
                );

                return;
            }  
            var sMessage = "";

            if (nAge >= 18) {
                sMessage =
                    sName +
                    " is eligible for voting";
            } else {

                sMessage =
                    sName +
                    " is NOT eligible for voting";
            }

            
            this.byId("resultText")
                .setText(sMessage);

            
            MessageToast.show(
                "Eligibility Checked"
            );
        }
    });
});