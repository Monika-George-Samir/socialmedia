import { GraphQLEnumType, GraphQLInt, GraphQLString } from "graphql"
import { RoleEnums } from "../../../common/enums/user.enums"



export const sayHiArgs = {
                    name: {type: GraphQLString},
                    age: {type: GraphQLInt},
                    role: {type: new GraphQLEnumType({
                                name: "Enum_Tybpe",
                                values: {
                                    admin: {value:RoleEnums.Admin},
                                    user: {value:RoleEnums.User},
                                }
                            })

                        }
                }