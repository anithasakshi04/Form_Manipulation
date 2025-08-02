function addContact(){
    let name=document.getElementById('name').value;
    let email=document.getElementById('email').value;
    let phone=document.getElementById('contact').value;
    let acc=document.getElementById('account').value;

    if(!name || !email || !phone){
        alert('Please fill');
        return;}
    
    let tablebody=document.getElementById("contacttablebody");
    let newrow=document.createElement('tr');

    let namecell=document.createElement('td');
    namecell.textContent=name;

    let emailcell=document.createElement('td');
    emailcell.textContent=email;

    let phonecell=document.createElement('td');
    phonecell.textContent=phone;

    let accountcell=document.createElement('td');
    accountcell.textContent=acc;


    newrow.appendChild(namecell);
    newrow.appendChild(emailcell);
    newrow.appendChild(phonecell);
    newrow.appendChild(accountcell);
    tablebody.appendChild(newrow);

    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('contact').value = '';
    document.getElementById('account').value = '';
}