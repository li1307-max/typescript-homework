import Cart from '../service/Cart';
import Book from '../domain/Book';
import Movie from '../domain/Movie';
import Smartphone from '../domain/Smartphone';

describe('Cart', () => {
    let cart: Cart;

    beforeEach(() => {
        cart = new Cart();
    });

    test('новая корзина должна быть пустой', () => {
        expect(cart.items.length).toBe(0);
    });

    test('добавляет книгу в корзину', () => {
        const book = new Book(1, 'Гарри Поттер', 'Роулинг', 500, 300);

        cart.add(book);

        expect(cart.items).toHaveLength(1);
    });

    test('не добавляет книгу повторно', () => {
        const book = new Book(1, 'Гарри Поттер', 'Роулинг', 500, 300);

        cart.add(book);
        cart.add(book);

        expect(cart.items).toHaveLength(1);
    });

    test('добавляет фильм в корзину', () => {
        const movie = new Movie(
            2,
            'Мстители',
            2012,
            'США',
            'Avengers Assemble!',
            'Фантастика, боевик',
            137,
            399
        );

        cart.add(movie);

        expect(cart.items).toHaveLength(1);
        expect(cart.items[0]).toBe(movie);
    });

    test('проверяет характеристики фильма', () => {
        const movie = new Movie(
            2,
            'Мстители',
            2012,
            'США',
            'Avengers Assemble!',
            'Фантастика, боевик',
            137,
            399
        );

        expect(movie.id).toBe(2);
        expect(movie.name).toBe('Мстители');
        expect(movie.year).toBe(2012);
        expect(movie.country).toBe('США');
        expect(movie.slogan).toBe('Avengers Assemble!');
        expect(movie.genre).toBe('Фантастика, боевик');
        expect(movie.duration).toBe(137);
        expect(movie.price).toBe(399);
    });

    test('не добавляет фильм повторно', () => {
        const movie = new Movie(
            2,
            'Мстители',
            2012,
            'США',
            'Avengers Assemble!',
            'Фантастика',
            137,
            399
        );

        cart.add(movie);
        cart.add(movie);

        expect(cart.items).toHaveLength(1);
    });

    test('возвращает копию списка товаров', () => {
        const book = new Book(1, 'Книга', 'Автор', 500, 100);

        cart.add(book);

        const items = cart.items;
        items.pop();

        expect(cart.items).toHaveLength(1);
    });

    test('считает общую стоимость товаров', () => {
        const book = new Book(1, 'Книга', 'Автор', 500, 100);
        const movie = new Movie(
            2, 'Мстители', 2012, 'США',
            'Avengers Assemble!', 'Фантастика', 137, 399
        );

        cart.add(book);
        cart.add(movie);

        expect(cart.getTotalPrice()).toBe(899);
    });

    test('стоимость пустой корзины равна нулю', () => {
        expect(cart.getTotalPrice()).toBe(0);
    });

    test('считает стоимость со скидкой 10 процентов', () => {
        const book = new Book(1, 'Книга', 'Автор', 1000, 100);

        cart.add(book);

        expect(cart.getTotalPriceWithDiscount(10)).toBe(900);
    });

    test('работает со скидкой 0 процентов', () => {
        const book = new Book(1, 'Книга', 'Автор', 1000, 100);

        cart.add(book);

        expect(cart.getTotalPriceWithDiscount(0)).toBe(1000);
    });

    test('работает со скидкой 100 процентов', () => {
        const book = new Book(1, 'Книга', 'Автор', 1000, 100);

        cart.add(book);

        expect(cart.getTotalPriceWithDiscount(100)).toBe(0);
    });

    test('не принимает отрицательную скидку', () => {
        expect(() => cart.getTotalPriceWithDiscount(-10))
            .toThrow(RangeError);
    });

    test('не принимает скидку больше 100 процентов', () => {
        expect(() => cart.getTotalPriceWithDiscount(110))
            .toThrow(RangeError);
    });

    test('удаляет товар по id', () => {
        const book = new Book(1, 'Книга', 'Автор', 500, 100);
        const movie = new Movie(
            2, 'Мстители', 2012, 'США',
            'Avengers Assemble!', 'Фантастика', 137, 399
        );

        cart.add(book);
        cart.add(movie);
        cart.deleteItem(1);

        expect(cart.items).toHaveLength(1);
        expect(cart.items[0].id).toBe(2);
    });

    test('не изменяет корзину при удалении отсутствующего товара', () => {
        const book = new Book(1, 'Книга', 'Автор', 500, 100);

        cart.add(book);
        cart.deleteItem(999);

        expect(cart.items).toHaveLength(1);
    });

    test('добавляет несколько смартфонов', () => {
        const phone = new Smartphone(1, 'iPhone', 100000);

        cart.add(phone);
        cart.add(phone);
        cart.add(phone);

        expect(cart.items).toHaveLength(3);
    });

    test('считает стоимость нескольких смартфонов', () => {
        const phone = new Smartphone(1, 'iPhone', 100000);

        cart.add(phone);
        cart.add(phone);

        expect(cart.getTotalPrice()).toBe(200000);
    });

    test('уменьшает количество смартфонов на один', () => {
        const phone = new Smartphone(1, 'iPhone', 100000);

        cart.add(phone);
        cart.add(phone);
        cart.add(phone);

        cart.decreaseItem(1);

        expect(cart.items).toHaveLength(2);
    });

    test('удаляет смартфон при уменьшении количества до нуля', () => {
        const phone = new Smartphone(1, 'iPhone', 100000);

        cart.add(phone);
        cart.decreaseItem(1);

        expect(cart.items).toHaveLength(0);
    });

    test('не изменяет корзину при уменьшении отсутствующего товара', () => {
        const phone = new Smartphone(1, 'iPhone', 100000);

        cart.add(phone);
        cart.decreaseItem(999);

        expect(cart.items).toHaveLength(1);
    });

    test('удаляет все экземпляры товара по id', () => {
        const phone = new Smartphone(1, 'iPhone', 100000);

        cart.add(phone);
        cart.add(phone);
        cart.add(phone);

        cart.deleteItem(1);

        expect(cart.items).toHaveLength(0);
    });
});