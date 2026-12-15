import Buyable from '../domain/Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    // Добавление товара в корзину
    add(item: Buyable): void {
        const existingItem = this._items.some(
            (cartItem) => cartItem.id === item.id
        );

        // Если товар уже существует и его нельзя покупать
        // в нескольких экземплярах, ничего не делаем
        if (existingItem && !item.isMultiple) {
            return;
        }

        this._items.push(item);
    }

    // Получение списка товаров
    get items(): Buyable[] {
        return [...this._items];
    }

    // Подсчёт общей стоимости
    getTotalPrice(): number {
        return this._items.reduce(
            (total, item) => total + item.price,
            0
        );
    }

    // Подсчёт стоимости с учётом скидки
    getTotalPriceWithDiscount(discount: number): number {
        if (discount < 0 || discount > 100) {
            throw new RangeError(
                'Скидка должна быть от 0 до 100 процентов'
            );
        }

        return this.getTotalPrice() * (1 - discount / 100);
    }

    // Удаление товара по id
    deleteItem(id: number): void {
        this._items = this._items.filter(
            (item) => item.id !== id
        );
    }

    // Уменьшение количества товара на один экземпляр
    decreaseItem(id: number): void {
        const index = this._items.findIndex(
            (item) => item.id === id
        );

        if (index === -1) {
            return;
        }

        this._items.splice(index, 1);
    }
}