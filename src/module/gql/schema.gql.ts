import { GraphQLEnumType, GraphQLInt, GraphQLNonNull, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql"
import { RoleEnums } from "../../common/enums/user.enums"
import { gqlAuth } from "../auth/gql/gql.auth"



    const query = new GraphQLObjectType({
        name: "Root_Query",
        fields: {
            ...gqlAuth.registerQuery()
        },
        
    })


export const schema = new GraphQLSchema({query})