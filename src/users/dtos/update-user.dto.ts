
import CreateUserDto from './create-user.dto';
import { PartialType } from "@nestjs/mapped-types";

class UpdateUserDto extends PartialType(CreateUserDto){

}
export default UpdateUserDto;
