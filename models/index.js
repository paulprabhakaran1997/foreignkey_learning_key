const sequelize = require('../config/db');

const User = require('./UserModel')(sequelize);
const Order = require('./OrderModel')(sequelize);
const OrderItem = require('./OrderItemModel')(sequelize);


User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE', as: 'user' });


Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'orderItems' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', onDelete: 'CASCADE', as: 'order' });



module.exports = {
    sequelize,
    User,
    Order,
    OrderItem
}




