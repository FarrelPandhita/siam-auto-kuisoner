// Script auto isi kuisoner siam ub. pastikan gunakan siam versi lama
// masuk ke menu kuisoner salah satu matkul dulu, lalu pencet F12, lalu masuk ke menu console dan pastekan kode di bawah
// setelah dipaste, langsung pencet ENTERu

var inputElements = document.getElementsByTagName("input");
  for (var i=0; i<inputElements.length; i++) 
    {
      if (inputElements[i].getAttribute('type') == 'radio' && inputElements[i].getAttribute('value') == '5') 
        {inputElements[i].checked = true;
        }
      }
jQuery("#saran").html("isi komentar kamu");
