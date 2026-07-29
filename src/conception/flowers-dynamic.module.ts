import { Module, DynamicModule } from '@nestjs/common';

@Module({})
export class FlowersModule {
  static forRoot(options: any): DynamicModule {
    return {
      module: FlowersModule,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      providers: [{ provide: 'OPTIONS', useValue: options }],
    };
  }
}
