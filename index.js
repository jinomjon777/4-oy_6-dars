const http=require("http")
const {v4}=require("uuid")
const bcrypt = require("bcryptjs")

const options= {"Content-Type": "application/json","Accses-Control-Allow-Origin": "*"}
const app=http.createServer((req,res)=>{

/////////////////////kurs///////////////////////
  ///auth
  if(req.url==="/register" && req.method==="POST"){
    req.on("data", async (chunk)=>{
        const {username, email, password}=JSON.parse(chunk)

        const users= read_file("kurs.json")

        const foundedEmail=users.find((item)=>item.email===email)

        if(foundedEmail){
            res.writeHead(400,options)
            return res.end(JSON.stringify({
                massage: "Email already exits!"
            }))
        }

        const foundedUsername=users.find((item)=>item.username===username)

        if(foundedUsername){
            res.writeHead(400,options)
            return res.end(JSON.stringify({
                massage: "Usernmae already exits!"
            }))
        }

        const hash = bcrypt.hash(password,12)

        users.push({
            id: v4(),
            username,
            email,
            password:hash,
        })

        write_file("kurs.json",users)

        res.writeHead(201,options)
        res.end(JSON.stringify({
            massage:"Registred"
        }))
    })
  }

///////////CRUD/////////////////
    const reqId=req.url.split("/").pop()
    const { read_file, write_file } = require("./api/file-system")
    
    /////get//////
    if(req.url==="/kurs" && req.method==="GET"){
        const fileData=read_file("kurs.json")

        res.writeHead(200,options)
        res.end(JSON.stringify(fileData))
    }

    //////get_one//////
    if(req.url===`/get_one_kurs/${reqId}` && req.method==="GET"){
        const fileData=read_file("kurs.json")

        const foundedProdact=fileData.find((item=>item.id===reqId))

        if(!foundedProdact){
            res.writeHead(404,options)
            return res.end(JSON.stringify({
                massage: "Prodact not found"
            }))
        }

        res.writeHead(200,options)
        res.end(JSON.stringify(foundedProdact))
    }


    ///////post///////
    if(req.url==="/add_kurs" && req.method==="POST"){
        req.on("data",(chunk)=>{
            const data=JSON.parse(chunk)
            const fileData=read_file("kurs.json")

            fileData.push({
                id: v4(),
                ...data
            })

            write_file("kurs.json",fileData)

            res.writeHead(201,options)
            res.end(JSON.stringify({
                massage: "Created"
            }))
        })
    }

    ////////update/////////////
    if(req.url==="/update_kurs/"+ reqId && req.method==="PUT"){
        req.on("data",(chunk)=>{
            const data=JSON.parse(chunk)
            const {title,desc}=data
            const fileData=read_file("kurs.json")

            const foundedProdact=fileData.find((item)=>item.id===reqId)

            if(!foundedProdact){
                res.writeHead(404,options) 
                return res.end(JSON.stringify({
                    massage: "Prodact not found"
                }))
            } 

            fileData.forEach((item)=>{
                if(item.id===reqId){
                    item.title= title ? title : item.title
                    item.desc= desc ? desc : item.desc
                }
            })
    
            res.writeHead(200,options)
            write_file("kurs.json",fileData)
            res.end(JSON.stringify({
                massage: "Updated"
            }))
        
        })
    }


    /////////delate/////////////
    if(req.url==="/delete_kurs/"+ reqId && req.method==="DELETE"){
        const fileData=read_file("kurs.json")

            const foundedProdact=fileData.find((item)=>item.id===reqId)

            if(!foundedProdact){
                res.writeHead(404,options) 
                return res.end(JSON.stringify({
                    massage: "Prodact not found"
                }))
            } 

            fileData.forEach((item,idx)=>{
                if(item.id===reqId){
                    fileData.splice(idx,1)
                }
            })
    
            res.writeHead(200,options)
            write_file("kurs.json",fileData)
            res.end(JSON.stringify({
                massage: "Deleted"
            }))
    }


    ///////////////////dorixonaSayti/////////////////////

    /////////CRUD/////////////////
    
    /////get//////
    if(req.url==="/dorixona" && req.method==="GET"){
        const fileData=read_file("dorixona.json")

        res.writeHead(200,options)
        res.end(JSON.stringify(fileData))
    }

    //////get_one//////
    if(req.url===`/get_one_dorixona/${reqId}` && req.method==="GET"){
        const fileData=read_file("dorixona.json")

        const foundedProdact=fileData.find((item=>item.id===reqId))

        if(!foundedProdact){
            res.writeHead(404,options)
            return res.end(JSON.stringify({
                massage: "Prodact not found"
            }))
        }

        res.writeHead(200,options)
        res.end(JSON.stringify(foundedProdact))
    }


    ///////post///////
    if(req.url==="/add_dorixona" && req.method==="POST"){
        req.on("data",(chunk)=>{
            const data=JSON.parse(chunk)
            const fileData=read_file("dorixona.json")

            fileData.push({
                id: v4(),
                ...data
            })

            write_file("dorixona.json",fileData)

            res.writeHead(201,options)
            res.end(JSON.stringify({
                massage: "Created"
            }))
        })
    }

    ////////update/////////////
    if(req.url==="/update_dorixona/"+ reqId && req.method==="PUT"){
        req.on("data",(chunk)=>{
            const data=JSON.parse(chunk)
            const {name,address,phone,work_time}=data
            const fileData=read_file("dorixona.json")

            const foundedProdact=fileData.find((item)=>item.id===reqId)

            if(!foundedProdact){
                res.writeHead(404,options) 
                return res.end(JSON.stringify({
                    massage: "Prodact not found"
                }))
            } 

            fileData.forEach((item)=>{
                if(item.id===reqId){
                    item.name= name ? name : item.name
                    item.address= address ? address : item.address
                    item.phone= phone ? phone : item.phone
                    item.work_time= work_time ? work_time : item.work_time
                }
            })
    
            res.writeHead(200,options)
            write_file("dorixona.json",fileData)
            res.end(JSON.stringify({
                massage: "Updated"
            }))
        
        })
    }


    /////////delate/////////////
    if(req.url==="/delete_dorixona/"+ reqId && req.method==="DELETE"){
        const fileData=read_file("dorixona.json")

            const foundedProdact=fileData.find((item)=>item.id===reqId)

            if(!foundedProdact){
                res.writeHead(404,options) 
                return res.end(JSON.stringify({
                    massage: "Prodact not found"
                }))
            } 

            fileData.forEach((item,idx)=>{
                if(item.id===reqId){
                    fileData.splice(idx,1)
                }
            })
    
            res.writeHead(200,options)
            write_file("dorixona.json",fileData)
            res.end(JSON.stringify({
                massage: "Deleted"
            }))
    }


    /////////////////////hodimlarRoyxati///////////////////////

  ///auth
  if(req.url==="/register_hodimlar" && req.method==="POST"){
    req.on("data", async (chunk)=>{
        const {username, email, password}=JSON.parse(chunk)

        const users= read_file("hodimlar.json")

        const foundedEmail=users.find((item)=>item.email===email)

        if(foundedEmail){
            res.writeHead(400,options)
            return res.end(JSON.stringify({
                massage: "Email already exits!"
            }))
        }

        const foundedUsername=users.find((item)=>item.username===username)

        if(foundedUsername){
            res.writeHead(400,options)
            return res.end(JSON.stringify({
                massage: "Usernmae already exits!"
            }))
        }

        const hash = bcrypt.hash(password,12)

        users.push({
            id: v4(),
            username,
            email,
            password:hash,
        })

        write_file("hodimlar.json",users)

        res.writeHead(201,options)
        res.end(JSON.stringify({
            massage:"Registred"
        }))
    })
  }



///////////////////dorilarRoyxati/////////////////////

/////////CRUD/////////////////
    
    /////get//////
    if(req.url==="/get_all_drugs" && req.method==="GET"){
        const fileData=read_file("drug.json")

        res.writeHead(200,options)
        res.end(JSON.stringify(fileData))
    }

    //////get_one//////
    if(req.url===`/get_one_drug/${reqId}` && req.method==="GET"){
        const fileData=read_file("drug.json")

        const foundedProdact=fileData.find((item=>item.id===reqId))

        if(!foundedProdact){
            res.writeHead(404,options)
            return res.end(JSON.stringify({
                massage: "Prodact not found"
            }))
        }

        res.writeHead(200,options)
        res.end(JSON.stringify(foundedProdact))
    }


    ///////post///////
    if(req.url==="/add_drug" && req.method==="POST"){
        req.on("data",(chunk)=>{
            const data=JSON.parse(chunk)
            const fileData=read_file("drug.json")

            fileData.push({
                id: v4(),
                ...data
            })

            write_file("drug.json",fileData)

            res.writeHead(201,options)
            res.end(JSON.stringify({
                massage: "Created"
            }))
        })
    }

    ////////update/////////////
    if(req.url==="/update_drug/"+ reqId && req.method==="PUT"){
        req.on("data",(chunk)=>{
            const data=JSON.parse(chunk)
            const {title,price}=data
            const fileData=read_file("drug.json")

            const foundedProdact=fileData.find((item)=>item.id===reqId)

            if(!foundedProdact){
                res.writeHead(404,options) 
                return res.end(JSON.stringify({
                    massage: "Prodact not found"
                }))
            } 

            fileData.forEach((item)=>{
                if(item.id===reqId){
                    item.title= title ? title : item.title
                    item.price= price ? price : item.price
                }
            })
    
            res.writeHead(200,options)
            write_file("drug.json",fileData)
            res.end(JSON.stringify({
                massage: "Updated"
            }))
        
        })
    }


    /////////delate/////////////
    if(req.url==="/delete_drug/"+ reqId && req.method==="DELETE"){
        const fileData=read_file("drug.json")

            const foundedProdact=fileData.find((item)=>item.id===reqId)

            if(!foundedProdact){
                res.writeHead(404,options) 
                return res.end(JSON.stringify({
                    massage: "Prodact not found"
                }))
            } 

            fileData.forEach((item,idx)=>{
                if(item.id===reqId){
                    fileData.splice(idx,1)
                }
            })
    
            res.writeHead(200,options)
            write_file("drug.json",fileData)
            res.end(JSON.stringify({
                massage: "Deleted"
            }))
    }
    
})

app.listen(3000,()=>{
  console.log("Server is runing at 3000");
})