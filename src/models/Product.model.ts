import {Table,Column,Model,DataType,Default} from 'sequelize-typescript'

@Table({
    tableName:'products'
})

class Product extends Model{
    @Column({
        type: DataType.CHAR(100)
    })
   // @Default('')
    name:string

    @Column({
        type: DataType.FLOAT(6,2)
    })
    price: number

    @Default(true)
    @Column({
        type: DataType.BOOLEAN
    })
    availability: boolean
}

// id name price availability

export default Product