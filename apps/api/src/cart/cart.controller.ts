import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  getCart(@Req() req: any) {
    return this.cartService.getCart(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('items')
  addItem(
    @Req() req: any,
    @Body() addCartItemDto: AddCartItemDto,
  ) {
    return this.cartService.addItem(
      req.user.userId,
      addCartItemDto,
    );
  }

@UseGuards(JwtAuthGuard)
@Patch('items/:productId')
  updateItem(
    @Req() req: any,
    @Param('productId') productId: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    return this.cartService.updateItem(
      req.user.userId,
      productId,
      updateCartItemDto,
    );
  }

@UseGuards(JwtAuthGuard)
@Delete('items/:productId')
  removeItem(
    @Req() req: any,
    @Param('productId') productId: string,
  ) {
    return this.cartService.removeItem(
      req.user.userId,
      productId,
    );
  }

@UseGuards(JwtAuthGuard)
@Delete()
  clearCart(@Req() req: any) {
    return this.cartService.clearCart(req.user.userId);
  }
}
