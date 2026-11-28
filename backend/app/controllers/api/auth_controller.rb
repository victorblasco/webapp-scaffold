module Api
  class AuthController < AppController
    skip_before_action :authenticate_user, only: [:login, :signup]

    def login
      login_params = Auth::LoginParamsValidator.new(params)
      return head :bad_request unless login_params.valid?

      result = Auth::UserAuthenticator.new(
        email: login_params.email,
        password: login_params.password).authenticate!

      return head :not_found unless result

      # Handle not verified error
      if result.is_a?(Hash) && result[:error] == :not_verified
        return render json: { error: "Your account is pending verification. Please wait for an administrator to verify your account." }, status: :forbidden
      end

      @user = result
    end

    def signup
      signup_params = Auth::SignupParamsValidator.new(params)

      return head :bad_request unless signup_params.valid?

      @user = Auth::UserCreator.new(
        name: signup_params.name,
        email: signup_params.email,
        password: signup_params.password).create!

      return head :bad_request unless @user.valid?

      rescue Auth::UserCreator::UserAlreadyExists
        return head :conflict
    end

    def logout
      current_user.update(api_key: nil)
    end

    def change_password
      change_password_params = Auth::ChangePasswordParamsValidator.new(params)
      return head :bad_request unless change_password_params.valid?

      Auth::PasswordChanger.new(
        user: current_user,
        current_password: change_password_params.current_password,
        new_password: change_password_params.new_password
      ).change!

    rescue Auth::PasswordChanger::InvalidCurrentPassword
      render json: { error: "Current password is incorrect" }, status: :unprocessable_content
    end
  end
end
