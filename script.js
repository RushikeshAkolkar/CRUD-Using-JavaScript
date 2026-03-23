var selectedRow = null
var eachtotal = 0.0;
var ftotal=[];
function onFormSubmit() {
    if (validate()) {
        var formData = readFormData();
        if (selectedRow == null)
            insertNewRecord(formData);
        else
            updateRecord(formData);
        resetForm();
    }
}

function readFormData() {
    var formData = {};
    formData["proName"] = document.getElementById("proName").value;
    formData["proq"] = document.getElementById("proq").value;
    formData["pprice"] = document.getElementById("pprice").value;
    formData["eachtotal"] = Number(document.getElementById("proq").value)*Number(document.getElementById("pprice").value);
    return formData;
}

function insertNewRecord(data) {
    var table = document.getElementById("proList").getElementsByTagName('tbody')[0];
    var newRow = table.insertRow(table.length);
    cell1 = newRow.insertCell(0);
    cell1.innerHTML = data.proName;
    cell2 = newRow.insertCell(1);
    cell2.innerHTML = data.proq;
    cell3 = newRow.insertCell(2);
    cell3.innerHTML = data.pprice;
    cell4 = newRow.insertCell(3);
    cell4.innerHTML = data.eachtotal;
    cell5 = newRow.insertCell(4);
    cell5.innerHTML = '<button onClick="onEdit(this)">Edit</button><button onClick="onDelete(this)">Delete</button>';
}

function resetForm() {
    document.getElementById("proName").value = "";
    document.getElementById("proq").value = "";
    document.getElementById("pprice").value = "";
    selectedRow = null;
}

function onEdit(td) {
    selectedRow = td.parentElement.parentElement;
    document.getElementById("proName").value = selectedRow.cells[0].innerHTML;
    document.getElementById("proq").value = selectedRow.cells[1].innerHTML;
    document.getElementById("pprice").value = selectedRow.cells[2].innerHTML;
}
function updateRecord(formData) {
    selectedRow.cells[0].innerHTML = formData.proName;
    selectedRow.cells[1].innerHTML = formData.proq;
    selectedRow.cells[2].innerHTML = formData.pprice;
}

function onDelete(td) {
    if (confirm('Are you sure to delete this record ?')) {
        row = td.parentElement.parentElement;
        document.getElementById("proList").deleteRow(row.rowIndex);
        resetForm();
    }
}
function validate() {
    isValid = true;
    if (document.getElementById("proName").value == "") {
        isValid = false;
    } else {
        isValid = true;
        if (!document.getElementById("fullNameValidationError").classList.contains("hide"))
            document.getElementById("fullNameValidationError").classList.add("hide");
    }
    return isValid;
}