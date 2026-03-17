import { HttpException, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { ICar } from './interfaces/car.interface';
import { CarDto } from './car.dto';

const carProjection = {
  __v: false,
  _id: false,
};

@Injectable()
export class CarService {
  constructor(@InjectModel('car') private readonly carModel: Model<ICar>) {}

  public async getCars(): Promise<CarDto[]> {
    const cars = await this.carModel.find({}, carProjection).exec();
    if (cars.length == 0) {
      throw new HttpException('No Cars Found', 404);
    }
    return cars;
  }

  public async postCar(car: CarDto) {
    const cars = new this.carModel(car);
    await cars.save();
    return cars;
  }

  public async getCarById(id: number): Promise<CarDto> {
    const cars = await this.carModel.findOne({ id }, carProjection).exec();
    if (!cars) {
      throw new HttpException('No Cars Found', 404);
    }
    return cars;
  }

  public async deleteCarById(id: number): Promise<number> {
    const cars = await this.carModel.deleteOne({ id }).exec();
    if (cars.deletedCount == 0) {
      throw new HttpException('No Cars Found', 404);
    }
    return id;
  }

  public async putCarById(
    id: number,
    propertyName: string,
    propertyValue: string,
  ): Promise<any> {
    const cars = await this.carModel
      .findOneAndUpdate(
        { id },
        {
          [propertyName]: propertyValue,
        },
        {
          new: true,
        },
      )
      .exec();
    if (!cars) {
      throw new HttpException('No Cars Found', 404);
    }
    return cars;
  }
}
