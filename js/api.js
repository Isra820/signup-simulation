export async function signup(data) { 
    await new Promise(resolve => setTimeout(resolve,1000));
    
    if (data.email === "fail@test.com") {
        throw new Error("Email already exists");
    }
    return {
        status:"success",
        user: {
            username: data.username,
            email: data.email
        }
    };
}