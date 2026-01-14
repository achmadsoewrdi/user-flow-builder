// generate id random
export const generateId = (prefix: string = 'id') : string =>{
    const timestamp = Date.now(); //unix timestamp
    const random = Math.random().toString(36).substring(2,8); //random string
    return `${prefix}_${timestamp}_${random}`;
}


// save five
export const downloadFile = (data:string, filename:string, type:string)=>{
    // buat blob
    const blob = new Blob([data], {type});

    // buat url
    const url = URL.createObjectURL(blob);

    // buat <a> element
    const Link = document.createElement('a');
    Link.href = url;
    Link.download = filename;

    // tambah ke dom dan klik
    document.body.appendChild(Link);
    Link.click();

    // cleanup
    document.body.removeChild(Link);
    URL.revokeObjectURL(url);
}

export const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
};