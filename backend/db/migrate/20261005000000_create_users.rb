class CreateUsers < ActiveRecord::Migration[7.1]
  def change
    create_table :users do |t|
      t.string :email, null: false
      t.string :name, null: false
      t.string :password_digest
      t.string :api_key
      t.boolean :is_admin, default: false, null: false
      t.datetime :verified_at
      t.string :locale, default: "en", null: false

      t.timestamps default: -> { 'CURRENT_TIMESTAMP' }
    end

    add_index :users, :email, unique: true
    add_index :users, :api_key
  end
end
