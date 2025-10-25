// TheGST - GST Calculator - jQuery

$(document).ready(function() {
    
    // Calculate GST using keyup() event on input field
    $('#actualAmount').keyup(function() {
        calculateGST();
    });

    // Calculate GST using change() event on dropdown
    $('#gstRate').change(function() {
        calculateGST();
    });

    // Calculate button using click() event
    $('#calculateBtn').click(function() {
        calculateGST();
    });

    // Reset button using click() event
    $('#resetBtn').click(function() {
        resetCalculator();
    });

    // Main calculation function
    function calculateGST() {
        // Get values using val()
        let actualAmount = parseFloat($('#actualAmount').val()) || 0;
        let gstRate = parseFloat($('#gstRate').val()) || 0;

        // Calculate GST amount
        let gstAmount = (actualAmount * gstRate) / 100;
        let totalAmount = actualAmount + gstAmount;

        // Calculate CGST and SGST (each is half of total GST)
        let cgst = gstAmount / 2;
        let sgst = gstAmount / 2;

        // Update display using html()
        $('#displayActual').html('₹' + actualAmount.toFixed(2));
        $('#displayGST').html('₹' + gstAmount.toFixed(2));
        $('#displayTotal').html('₹' + totalAmount.toFixed(2));

        // Update GST breakdown
        if (gstRate > 0) {
            $('#gstBreakdown').html('(' + gstRate + '% GST Applied)');
        } else {
            $('#gstBreakdown').html('');
        }

        // Update table values
        $('#tableActual').html('₹' + actualAmount.toFixed(2));
        $('#cgstLabel').html('CGST (' + (gstRate / 2) + '%)');
        $('#cgstAmount').html('₹' + cgst.toFixed(2));
        $('#sgstLabel').html('SGST (' + (gstRate / 2) + '%)');
        $('#sgstAmount').html('₹' + sgst.toFixed(2));
        $('#tableGST').html('₹' + gstAmount.toFixed(2));
        $('#tableTotal').html('₹' + totalAmount.toFixed(2));
    }

    // Reset function
    function resetCalculator() {
        $('#actualAmount').val('');
        $('#gstRate').val('18');
        
        // Reset all displays using html()
        $('#displayActual').html('₹0.00');
        $('#displayGST').html('₹0.00');
        $('#displayTotal').html('₹0.00');
        $('#gstBreakdown').html('');
        
        $('#tableActual').html('₹0.00');
        $('#cgstLabel').html('CGST (0%)');
        $('#cgstAmount').html('₹0.00');
        $('#sgstLabel').html('SGST (0%)');
        $('#sgstAmount').html('₹0.00');
        $('#tableGST').html('₹0.00');
        $('#tableTotal').html('₹0.00');
    }

    // Initialize on page load
    calculateGST();
});
