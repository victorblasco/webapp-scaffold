class Auth::UserCreator
  class UserAlreadyExists < StandardError; end

  attr_reader :name, :email, :password

  def initialize(name:, email:, password:)
    @name = name
    @email = email
    @password = password
  end

  def create!
    verified_at = Time.current unless Rails.configuration.x.verify_signups
    User.create(name: name, email: email, password: password, verified_at: verified_at)

  rescue ActiveRecord::RecordNotUnique
    raise UserAlreadyExists
  end
end
