class Auth::UserCreator
  class UserAlreadyExists < StandardError; end

  attr_reader :name, :email, :password

  def initialize(name:, email:, password:)
    @name = name
    @email = email
    @password = password
  end

  def create!
    User.create(name: name, email: email, password: password)

  rescue ActiveRecord::RecordNotUnique
    raise UserAlreadyExists
  end
end
