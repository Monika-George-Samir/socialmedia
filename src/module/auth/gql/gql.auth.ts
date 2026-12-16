import { GraphQLEnumType, GraphQLInt, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql"
import { RoleEnums } from "../../../common/enums/user.enums"
import { sayHiTypes } from "./auth.types.gql"
import { sayHiArgs } from "./auth.args.gql"
import { sayHiResolver } from "./auth.resolver"


class GqlAuth {
    constructor(){}

    registerQuery(){
        return {
        sayHi: {
                type: sayHiTypes,
                args:sayHiArgs,
                resolve: sayHiResolver.sayHiResolve
            }
        }    
    }
}

export const gqlAuth = new GqlAuth()