import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.get<string[]>('roles', context.getHandler());
    if (!requiredRoles) return true; // Если роли не указаны, пускаем всех

    const { user } = context.switchToHttp().getRequest();
    // В реальности здесь должна быть проверка user.role из JWT
    // Для теста предположим, что роль админа есть у пользователя с определенным email
    return requiredRoles.some((role) => user?.role?.includes(role));
  }
}