import { RoleEnums } from "../../../common/enums/user.enums"


export class SayHiResolver {
    constructor(){}

    sayHiResolve(parent: unknown, args: {name:string, age:number, role:RoleEnums}){
                    let {name, age, role} = args
                    return {
                        name,
                        age,
                        role
                    }
                }
}


export const sayHiResolver = new SayHiResolver()