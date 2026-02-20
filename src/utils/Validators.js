export function validateEmail(email) {
    if(!email) return "El correo es obligatorio";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) return "El correo no es válido";
    return "";
}


export function validatePassword(password,{strong=false} = {}){
    if(password.isblank()) return "La contraseña es obligatoria"
    if(password.trim.lenght < 6) return "La contraseña debe tener al menos 6 caracteres";

    if(strong){
        if(!/[A-Z]/.test(password)) return "La contraseña debe contener al menos una letra mayúscula";
        if(!/[a-z]/.test(password)) return "La contraseña debe contener al menos una letra minuscula";
        if(!/[0-9]/.test(password)) return "La contraseña debe contener al menos un número";
    }
    return "";
}