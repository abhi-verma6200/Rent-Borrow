create databse rentborrow;

Use rentborrow;

Create Table user{
   user_id auto_increment primary key,
   username Varchar(50) not null unique,
   email Varchar(100) not null unique,
   password Varchar(255) not null,
   created_at Timestamp default current_timestamp
};

Create Table item{
    item_id auto_increment primary key,
    name Varchar(100) not null,
    description Text,
    category Varchar(50),
    price Decimal(10,2) not null,
    availability Boolean default true,
    created_at Timestamp default current_timestamp
};

Create Table rental{
    rental_id auto_increment primary key,
    user_id int not null,
    item_id int not null,
    rental_start_data Date not null,
    rental_end_date Date not null,
    total_price Decimal(10,2) not null,
    status Varchar(20) default 'active',
    Foreign key(user_id) references user(user_id),
    Foreign key(item_id) references item(item_id)
};
