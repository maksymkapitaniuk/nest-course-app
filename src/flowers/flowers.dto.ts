import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class CreateFlowersDto {
  @IsString({
    message: 'Name is not of type "string"',
  })
  @ApiProperty({
    example: 'Max',
    required: true,
  })
  name!: string;

  @IsString()
  @ApiProperty({
    example: 'Red',
    required: true,
  })
  color!: string;

  @IsNumber()
  @ApiProperty({
    example: 5,
    required: true,
  })
  price!: number;
}

export type TUpdateFlowersDto = Partial<CreateFlowersDto>;
