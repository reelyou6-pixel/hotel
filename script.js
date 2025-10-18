const SHEET_ID = "16lnOHdnO1wCz8oApAJIwN_tpdRdTStl5DAPbk030jsU";
const SHEET_NAME = "Sheet1";

function doGet(e) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const headers = data.shift();
  const arr = data.map(r => {
    let obj = {};
    headers.forEach((h, i) => obj[h] = r[i]);
    return obj;
  });
  return ContentService.createTextOutput(JSON.stringify(arr))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  const body = JSON.parse(e.postData.contents);
  
  // إذا الطلب لحذف
  if (body.action === "delete") {
    const idx = body.index;
    // +1 لأنه الصفوف تبدأ من 1، و header في الصف 1
    sheet.deleteRow(idx + 1);
    return ContentService.createTextOutput(JSON.stringify({ status: "deleted" }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // إذا الطلب لتحديث
  if (body.action === "update") {
    const old = body.old;
    const updated = body.updated;
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    for (let i = 1; i < data.length; i++) {
      let row = data[i];
      // تحقق إذا هذا هو الصف المطلوب (مقارنة جميع الحقول)
      let match = headers.every((h, j) => String(row[j]) === String(old[h]));
      if (match) {
        // وجد الصف، حدّثه
        headers.forEach((h, j) => {
          if (h in updated) {
            sheet.getRange(i + 1, j + 1).setValue(updated[h]);
          }
        });
        break;
      }
    }
    return ContentService.createTextOutput(JSON.stringify({ status: "updated" }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // خلاف ذلك، إضافة حجز جديد
  const data = body;
  sheet.appendRow([
    data.name,
    data.email,
    data.phone,
    data.roomType,
    data.days,
    data.checkIn,
    data.checkOut,
    data.notes
  ]);
  return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
