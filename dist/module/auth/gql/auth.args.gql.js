"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sayHiArgs = void 0;
const graphql_1 = require("graphql");
const user_enums_1 = require("../../../common/enums/user.enums");
exports.sayHiArgs = {
    name: { type: graphql_1.GraphQLString },
    age: { type: graphql_1.GraphQLInt },
    role: { type: new graphql_1.GraphQLEnumType({
            name: "Enum_Tybpe",
            values: {
                admin: { value: user_enums_1.RoleEnums.Admin },
                user: { value: user_enums_1.RoleEnums.User },
            }
        })
    }
};
