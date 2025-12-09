import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

import { ApiProperty } from '@nestjs/swagger';


//Entidad
@Entity('users')
class User {
    @PrimaryGeneratedColumn()
     @ApiProperty()
    id: number;
    
    @Column({type: 'varchar', length: 255})
     @ApiProperty()
    name: string;

    @Column({type:'varchar'})
    email: string;

    @Column({type: 'varchar', length: 255})
    
     @ApiProperty()
    edad: number;
  
}
export default User;


