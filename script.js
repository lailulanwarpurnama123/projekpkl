let jurusanDipilih = "";
let jurusanTerkunci = false;
function proseslogin(){

let user=document.getElementById("username").value;

let pass=document.getElementById("password").value;


if(user=="admin" && pass=="123"){

localStorage.setItem("role","admin");

document.getElementById("login").style.display="none";

window.location="admin.html";

document.getElementById("judul").innerHTML=
"Dashboard Admin";


}

else if(user=="siswa" && pass=="123"){

localStorage.setItem("role","siswa");

document.getElementById("login").style.display="none";

document.getElementById("dashboard").style.display="block";

document.getElementById("judul").innerHTML=
"Dashboard Siswa";

}

else{

alert("Username atau Password salah");

}

}


function logout(){

location.reload();

}


function showTKJ(){



jurusanDipilih="TKJ";

localStorage.setItem("jurusan","TKJ");

document.getElementById("info").innerHTML=`

<h2 style="color:white;">Teknik Komputer dan Jaringan</h2>

<p style="color:white;">

<br>

<p>

TKJ adalah jurusan yang mempelajari:

<br><br>

tjkt adalah keahlian yang mempelajari ilmu komputer, jaringan, dan telekomunikasi 
bidang ini mencakub berbagai aspek, mulai dari peraktik dan pemeliharan komputer,
instalasi dan konfigurasi jaringan, hingga manajemen pemeliharaan sistem telekomunikasi.

<br>



<br>



<br>



<br>



<br>


</p>

`;

}



function showAKL(){

jurusanDipilih="AKL";

localStorage.setItem("jurusan","AKL");

document.getElementById("info").innerHTML=`

<h2 style="color:white;">Akuntansi dan Keuangan Lembaga</h2>

<p style="color:white;">

<br>

<p>

AKL adalah jurusan yang mempelajari:

<br><br>

akutansi adalah bidang studi yang mempelajari tentang pencetakan, pengukuran,
dan pelaporan informasi keuangan suatu organisasi atau entitas. 
jurusan ini mengajarkan bagaimana mencatat transaksi keuangan, menyusun laporan
keuangan yang relevan bagi pemangku kepentingan.

<br>



<br>



<br>



<br>

`;

}


document.getElementById("cardTKJ").style.opacity="1";

document.getElementById("cardTKJ").style.pointerEvents="auto";


document.getElementById("cardAKL").style.opacity="1";

document.getElementById("cardAKL").style.pointerEvents="auto";


function showProfil(){

document.getElementById("info").innerHTML=`

<div class="profil-box">

<h2>Profil Siswa</h2>

<br>

<label>Nama</label>

<input type="text" id="nama" value="">

<label>Kelas</label>

<input type="text" id="kelas" value="XII ${jurusanDipilih}">

<label>Email</label>

<input type="email" id="email" value="">

<button onclick="saveProfil()">

Simpan Profil

</button>

</div>

`;

}

function saveProfil(){

let nama=document.getElementById("nama").value;

let kelas=document.getElementById("kelas").value;

let email=document.getElementById("email").value;

let deskripsi="";


if(jurusanDipilih=="TKJ"){

deskripsi=`TJKT adalah keahlian yang mempelajari ilmu komputer, jaringan, dan telekomunikasi. Bidang ini mencakup praktik dan pemeliharaan komputer.`;

}

else if(jurusanDipilih=="AKL"){

deskripsi=`Akuntansi adalah bidang studi yang mempelajari pencatatan, pengukuran, dan pelaporan informasi keuangan suatu organisasi atau entitas.`;

}

localStorage.setItem("nama",nama);

localStorage.setItem("kelas",kelas);

localStorage.setItem("email",email);

localStorage.setItem("jurusan",jurusanDipilih);

let data = JSON.parse(localStorage.getItem("dataSiswa")) || [];

data.push({
    nama:nama,
    kelas:kelas,
    email:email,
    jurusan:jurusanDipilih
});
localStorage.setItem(

"dataSiswa",

JSON.stringify(data)

);

localStorage.setItem("deskripsi",deskripsi);

window.location="profil.html";

}