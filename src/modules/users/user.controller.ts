import { Body, Controller, Get, Post } from "@nestjs/common";
import { response } from "express";

@Controller('users')
export class UserController {
    @Post('create')
    createUser(@Body() data: {name: string; password: string}) {
        const requiredFields = ['name', 'password'];
        for (const field of requiredFields) {
            if (!data[field]){
                return {
                    statusCode:400,
                    response: new Error(`Field ${field} is required`).message,
                };
            }
        }
        return { message: 'User Created' };
    }
}

