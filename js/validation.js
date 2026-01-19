export function validateForm({username,email,password}) {
    if(!username || !email || !password) {
        return {
            valid:false,
            message:"All fields are required."
        };
    }

    if (username.length <3) {
        return {
            valid:false,
            message: "Username must be at least 3 characteres long."
        };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) {
        return {
            valid:false,
            message:"Please enter a valid email address."
        };
    }

    if(password.length <6) {
        return {
            valid:false,
            message:"Password must be at least 6 characters long."
        };
    }
    
    return {
        valid:true,
    };
}
