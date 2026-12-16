import { GraphQLEnumType, GraphQLInt, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { RoleEnums } from "../../../common/enums/user.enums";


export const sayHiTypes = new GraphQLObjectType({
                    name: "sayhitype",
                    fields:{
                        name : {type: new GraphQLNonNull(GraphQLString)},
                        age: {type: new GraphQLNonNull(GraphQLInt)},
                        role: {
                            type: new GraphQLEnumType({
                                name: "Enum_Type",
                                values: {
                                    admin: {value:RoleEnums.Admin},
                                    user: {value:RoleEnums.User},
                                }
                            }),

                        }
                    }
                })